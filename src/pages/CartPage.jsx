import { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import {
  CreditCard,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Lock,
  X,
  Wallet,
  MapPin,
  Sparkles,
  Truck,
  Check,
} from 'lucide-react';
import { getProductById as getLocalProductById, formatPriceEUR } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { useCatalog } from '../context/CatalogContext.jsx';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CardPaymentForm } from '../components/StripeCardForm.jsx';
import { createOrder, decrementProductStock } from '../firebase/collections.js';
import SEO from '../components/SEO.jsx';
import { navigate } from '../router.js';

// Initialize Stripe with publishable key
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

const FREE_SHIPPING_THRESHOLD_CENTS = 6000; // 60,00 € for free shipping

const CARRIER_LOGOS = {
  chronopost: '/transporteurs/chronopost.svg',
  colissimo: '/transporteurs/colissimo.svg',
  mondial_relay: '/transporteurs/mondial-relay.svg',
  mondialrelay: '/transporteurs/mondial-relay.svg',
  gls: '/transporteurs/gls.svg',
  dpd: '/transporteurs/dpd.svg',
  ups: '/transporteurs/ups.svg',
};

function carrierLogoSrc(opt) {
  const key = String(opt.carrierCode || opt.carrier || '').toLowerCase().replace(/[\s\-]+/g, '_');
  return CARRIER_LOGOS[key] || opt.logoUrl || '/transporteurs/colis.svg';
}

export default function CartPage() {
  const { items, removeItem, setQuantity, clearCart } = useCart();
  const { getProductById: getCatalogProductById, loading: catalogLoading } = useCatalog();
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderFinalizing, setOrderFinalizing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paidAmount, setPaidAmount] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    addressComplement: '',
    deliveryNotes: '',
    city: '',
    postalCode: ''
  });
  const [shippingInfo, setShippingInfo] = useState(null); // { shippingOptionCode, name, priceCents, carrier }

  // Build cart lines with correct pricing
  const lines = useMemo(() => {
    return items
      .map((it) => {
        const product = getCatalogProductById?.(it.productId) || getLocalProductById(it.productId);
        if (!product) return null;
        const quantity = Math.max(1, Number(it.quantity) || 1);
        // Use stored promotional price if available, otherwise use product price
        const priceCents = it.priceCents || product.priceCents || 0;
        const originalPriceCents = it.originalPriceCents || product.priceCents || 0;
        const hasPromotion = it.promotionId && originalPriceCents > priceCents;
        const lineTotalCents = priceCents * quantity;
        return {
          product,
          quantity,
          priceCents,
          originalPriceCents,
          lineTotalCents,
          hasPromotion,
          promotionId: it.promotionId,
          savingsPerUnit: hasPromotion ? originalPriceCents - priceCents : 0,
          outOfStock: Number(product.stock) === 0,
        };
      })
      .filter(Boolean);
  }, [items, getCatalogProductById]);

  const subtotalCents = useMemo(
    () => lines.reduce((sum, l) => sum + l.lineTotalCents, 0),
    [lines]
  );

  const shippingCents = shippingInfo?.priceCents || 0;
  const totalCents = subtotalCents + shippingCents;

  // Total weight in grams: real product weights + ~150g of parcel packaging
  const PACKAGING_GRAMS = 150;
  const totalWeightGrams = useMemo(
    () => PACKAGING_GRAMS + lines.reduce((sum, l) => sum + (l.product.weightGrams || 300) * l.quantity, 0),
    [lines]
  );

  const hasOutOfStock = useMemo(() => lines.some((l) => l.outOfStock), [lines]);

  const hasPromotions = useMemo(() => lines.some((l) => l.promotionId), [lines]);
  const totalSavings = useMemo(() => {
    return lines.reduce((sum, l) => {
      if (l.originalPriceCents && l.originalPriceCents !== l.priceCents) {
        return sum + (l.originalPriceCents - l.priceCents) * l.quantity;
      }
      return sum;
    }, 0);
  }, [lines]);

  const handlePaymentSuccess = useCallback(async (amount, paymentMethod, customerInfo = {}) => {
    if (!lines || lines.length === 0) {
      console.warn('[Order] Cannot create order: cart is empty');
      return;
    }
    const finalAmount = amount || totalCents;
    const processingStartedAt = Date.now();
    setPaidAmount(finalAmount);
    setOrderFinalizing(true);
    setIsProcessing(true);

    // Create order in Firebase
    try {
      const orderData = {
        customer: {
          firstName: customerInfo.firstName || '',
          lastName: customerInfo.lastName || '',
          email: customerInfo.email || '',
          phone: customerInfo.phone || '',
          address: customerInfo.address || '',
          addressComplement: customerInfo.addressComplement || '',
          deliveryNotes: customerInfo.deliveryNotes || '',
          city: customerInfo.city || '',
          postalCode: customerInfo.postalCode || ''
        },
        items: lines.map(line => ({
          productId: line.product.id,
          name: line.product.name,
          quantity: line.quantity,
          priceCents: line.priceCents,
          totalCents: line.lineTotalCents,
        })),
        subtotalCents,
        shippingCents,
        totalAmountCents: finalAmount,
        paymentMethod: paymentMethod || 'unknown',
        status: 'paid',
        shipping: shippingInfo ? {
          shippingOptionCode: shippingInfo.shippingOptionCode,
          name: shippingInfo.name,
          carrier: shippingInfo.carrier,
          carrierCode: shippingInfo.carrierCode || '',
          deliveryMethod: shippingInfo.deliveryMethod || '',
          isServicePoint: !!shippingInfo.isServicePoint,
          priceCents: shippingInfo.priceCents,
          servicePoint: shippingInfo.servicePoint || null,
          pickupLocation: shippingInfo.pickupLocation || null,
          status: 'pending',
        } : null,
        createdAt: new Date().toISOString(),
      };

      const saved = await createOrder(orderData);
      console.log('[Order] Order saved successfully');

      // 1. Decrement product stock in Firestore
      try {
        await decrementProductStock(orderData.items);
      } catch (stockErr) {
        console.warn('[Order] Stock decrement failed:', stockErr);
      }

      // 2. Send automatic confirmation email to customer
      try {
        await fetch('/api/send-order-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'order_confirmation',
            order: saved || orderData,
            recipientEmail: customerInfo.email,
            recipientName: `${customerInfo.firstName || ''} ${customerInfo.lastName || ''}`.trim(),
          }),
        });
      } catch (emailErr) {
        console.warn('[Order] Customer confirmation email failed:', emailErr);
      }

      // 3. Send instant notification email to Admin(s)
      try {
        await fetch('/api/send-order-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'admin_order_notification',
            order: saved || orderData,
          }),
        });
      } catch (adminEmailErr) {
        console.warn('[Order] Admin order alert email failed:', adminEmailErr);
      }
    } catch (err) {
      console.error('[Order] Failed to save order:', err);
    }

    const elapsed = Date.now() - processingStartedAt;
    if (elapsed < 900) {
      await new Promise((resolve) => setTimeout(resolve, 900 - elapsed));
    }

    setOrderComplete(true);
    clearCart();
    setOrderFinalizing(false);
    setIsProcessing(false);
  }, [clearCart, totalCents, lines, subtotalCents, shippingCents, shippingInfo]);

  return (
    <>
      <SEO
        title="Panier - Commande Cosmétiques LPG | Mey Beauty Viry-Châtillon"
        description="Finalisez votre commande de cosmétiques LPG à Viry-Châtillon (91). Paiement sécurisé par carte ou PayPal. Retrait en institut ou livraison en Ile-de-France."
        keywords="panier cosmétiques Viry-Châtillon, commande LPG Essonne 91, paiement sécurisé beauté, achat soins visage IDF, boutique en ligne beauté Ile-de-France"
        url="https://meybeauty.fr/panier"
        noindex={true}
      />
      <main className="cart-page">
      <section className="page-hero-banner" aria-label="Bannière">
        <h1>Panier</h1>
        <div className="breadcrumb">
          <a href="/">Accueil</a>
          <span>/</span>
          <span>Panier</span>
        </div>
      </section>

      <section className="cart-layout" aria-label="Contenu du panier">
        <div className="cart-main">
          {lines.length === 0 ? (
            <div className="cart-empty">
              <div className="legal-block">
                {catalogLoading && items.length > 0 ? (
                  <>
                    <h2>Chargement du panier…</h2>
                    <p>Récupération de vos produits en cours.</p>
                  </>
                ) : (
                  <>
                    <h2>Ton panier est vide</h2>
                    <p>
                      Ajoute des produits depuis la boutique.
                      <br />
                      <a href="/boutique">Aller à la boutique</a>
                    </p>
                  </>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="cart-table" role="table" aria-label="Liste des produits">
                <div className="cart-row cart-head" role="row">
                  <div role="columnheader">Produit</div>
                  <div role="columnheader">Prix</div>
                  <div role="columnheader">Quantité</div>
                  <div role="columnheader">Total</div>
                  <div role="columnheader"></div>
                </div>

                {lines.map((l) => (
                  <div key={l.product.id} className="cart-row" role="row">
                    <div className="cart-product" role="cell">
                      <img
                        src={l.product.images?.[0]}
                        alt={l.product.name}
                        className="cart-product-img"
                        loading="lazy"
                      />
                      <div className="cart-product-meta">
                        <div className="cart-product-name">{l.product.name}</div>
                        <div className="cart-product-cat">{l.product.category}</div>
                        {l.outOfStock && (
                          <div style={{ color: '#b91c1c', fontSize: 11, fontWeight: 600, marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Rupture de stock
                          </div>
                        )}
                      </div>
                    </div>

                    <div role="cell" className="cart-price">
                      {l.hasPromotion ? (
                        <div className="cart-price-promo">
                          <span className="cart-price-original">{formatPriceEUR(l.originalPriceCents)}</span>
                          <span className="cart-price-current">{formatPriceEUR(l.priceCents)}</span>
                        </div>
                      ) : (
                        formatPriceEUR(l.priceCents)
                      )}
                    </div>

                    <div role="cell" className="cart-qty">
                      <div className="cart-qty-wrap">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => setQuantity(l.product.id, Math.max(1, l.quantity - 1))}
                          aria-label="Diminuer"
                        >
                          −
                        </button>
                        <input
                          className="cart-qty-input"
                          type="number"
                          min={1}
                          value={l.quantity}
                          onChange={(e) => setQuantity(l.product.id, Math.max(1, Number(e.target.value) || 1))}
                          aria-label="Quantité"
                        />
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => setQuantity(l.product.id, l.quantity + 1)}
                          aria-label="Augmenter"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div role="cell" className="cart-line-total">
                      {formatPriceEUR(l.lineTotalCents)}
                    </div>

                    <div role="cell" className="cart-remove">
                      <button type="button" className="cart-remove-btn" onClick={() => removeItem(l.product.id)}>
                        Retirer
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-actions">
                <button type="button" className="cart-clear" onClick={clearCart}>
                  Vider le panier
                </button>
                <a className="cart-back" href="/boutique">
                  Continuer mes achats
                </a>
              </div>
            </>
          )}
        </div>

        <aside className="cart-summary" aria-label="Récapitulatif">
          <div className="cart-summary-box cart-summary-box-modern">
            <div className="cart-summary-title">
              <Sparkles size={16} strokeWidth={2} />
              Récapitulatif
            </div>
            <div className="cart-summary-line">
              <span>Sous‑total</span>
              <span>{formatPriceEUR(subtotalCents)}</span>
            </div>
            <div className="cart-summary-line">
              <span>Livraison</span>
              <span>{shippingCents > 0 ? formatPriceEUR(shippingCents) : 'Selon options'}</span>
            </div>
            <div className="cart-summary-total">
              <span>Total</span>
              <span>{formatPriceEUR(totalCents)}</span>
            </div>

            {orderFinalizing ? (
              <div className="cart-order-processing" aria-live="polite">
                <span className="cart-processing-spinner" aria-hidden="true" />
                <h3>Finalisation de votre commande…</h3>
                <p>
                  Nous enregistrons votre commande et préparons vos confirmations.
                  Merci de ne pas fermer cette page.
                </p>
              </div>
            ) : orderComplete ? (
              <div className="cart-order-success">
                <div className="cart-success-icon">
                  <CheckCircle size={32} strokeWidth={2} />
                </div>
                <h3>Merci pour votre commande !</h3>
                <p className="cart-success-text">
                  Votre paiement a bien été reçu. Un email de confirmation vous sera envoyé dans quelques instants.
                </p>
                <div className="cart-success-details">
                  <span className="cart-success-label">Montant payé</span>
                  <span className="cart-success-amount">{formatPriceEUR(paidAmount)}</span>
                </div>
                {paidAmount > 0 && totalSavings > 0 && (
                  <p className="cart-success-savings">Vous avez économisé {formatPriceEUR(totalSavings)}</p>
                )}
                <button className="cart-success-btn" onClick={() => { setOrderComplete(false); navigate('/boutique'); }}>
                  Continuer mes achats <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className="cart-pay-main-btn"
                  onClick={() => setShowCheckout(true)}
                  disabled={subtotalCents === 0 || hasOutOfStock}
                >
                  <CreditCard size={18} strokeWidth={1.8} />
                  Commander {formatPriceEUR(totalCents)}
                  <ArrowRight size={16} />
                </button>
                <p className="cart-pay-main-note">
                  Paiement sécurisé · Vous pourrez choisir carte bancaire ou PayPal
                </p>
                {hasOutOfStock && (
                  <p style={{ color: '#b91c1c', fontSize: 12, fontWeight: 500, marginTop: 8, textAlign: 'center' }}>
                    Retirez les produits en rupture de stock pour finaliser votre commande.
                  </p>
                )}
              </>
            )}

            {showCheckout && (
              <Elements stripe={stripePromise}>
                <CheckoutModal
                  amount={totalCents}
                  subtotalCents={subtotalCents}
                  shippingCents={shippingCents}
                  totalSavings={totalSavings}
                  customerInfo={customerInfo}
                  setCustomerInfo={setCustomerInfo}
                  shippingInfo={shippingInfo}
                  setShippingInfo={setShippingInfo}
                  totalWeightGrams={totalWeightGrams}
                  onSuccess={handlePaymentSuccess}
                  isProcessing={isProcessing}
                  setIsProcessing={setIsProcessing}
                  onClose={() => setShowCheckout(false)}
                />
              </Elements>
            )}
          </div>
        </aside>
      </section>
    </main>
    </>
  );
}

// Checkout modal with three steps:
// 1. Customer information
// 2. Shipping method selection (Sendcloud delivery options)
// 3. Payment method selection (Card or PayPal)
function CheckoutModal({ amount, subtotalCents, shippingCents, totalSavings, customerInfo, setCustomerInfo, shippingInfo, setShippingInfo, totalWeightGrams, onSuccess, isProcessing, setIsProcessing, onClose }) {
  const [step, setStep] = useState('customer'); // 'customer' | 'shipping' | 'payment' | 'card' | 'paypal'
  const [paypalReady, setPaypalReady] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [deliveryLoading, setDeliveryLoading] = useState(false);
  const [deliveryError, setDeliveryError] = useState('');
  const [servicePoints, setServicePoints] = useState([]);
  const [servicePointsLoading, setServicePointsLoading] = useState(false);
  const [servicePointsError, setServicePointsError] = useState('');
  const [selectedPickupInstitute, setSelectedPickupInstitute] = useState('Mey Beauty · Place du Marché');
  const [addressSuggestions, setAddressSuggestions] = useState([]);
  const [showAddressSuggestions, setShowAddressSuggestions] = useState(false);
  const [addressSearchTimeout, setAddressSearchTimeout] = useState(null);

  const paypalButtonRef = useRef(null);
  const paypalButtonsRef = useRef(null);
  const renderTimeoutRef = useRef(null);
  const customerInfoRef = useRef(customerInfo);

  const amountEuros = (amount / 100).toFixed(2);
  const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

  // Free shipping booster temporarily disabled (kept for future version)
  const isFreeShipping = false;

  useEffect(() => {
    customerInfoRef.current = customerInfo;
  }, [customerInfo]);

  useEffect(() => {
    if (!isCustomerFormValid() && errorMsg && !errorMsg.includes('PayPal')) {
      return;
    }
    if (isCustomerFormValid() && errorMsg && errorMsg.includes('informations client')) {
      setErrorMsg('');
    }
  }, [customerInfo, errorMsg]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const isCustomerFormValid = () => {
    const info = customerInfoRef.current;
    return info && info.firstName?.trim() && info.lastName?.trim() && info.email?.trim() && info.phone?.trim() && info.address?.trim() && info.city?.trim() && info.postalCode?.trim();
  };

  const handleCustomerSubmit = () => {
    if (!isCustomerFormValid()) {
      setErrorMsg('Veuillez remplir toutes vos informations client.');
      return;
    }
    setErrorMsg('');
    setStep('shipping');
  };

  const isServicePointOption = useCallback((opt) => {
    if (!opt) return false;
    const code = String(opt.shippingOptionCode || '').toLowerCase();
    const method = String(opt.deliveryMethod || '').toLowerCase();
    const optionCode = code.includes(':') ? code.split(':').slice(1).join(':') : code;
    return optionCode.includes('service_point') || optionCode.includes('post-office') || optionCode.includes('locker_delivery') || optionCode.includes('relay') || method.includes('service_point');
  }, []);

  // Fetch service points (relais) for chosen carrier & postal code
  const fetchServicePoints = useCallback(async (carrier, postalCode) => {
    if (!postalCode) return;
    setServicePointsLoading(true);
    setServicePointsError('');
    try {
      const resp = await fetch(`/api/sendcloud-service-points?postalCode=${encodeURIComponent(postalCode)}&carrier=${encodeURIComponent(carrier || '')}`);
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Erreur lors du chargement des points relais');
      setServicePoints(data.points || []);
    } catch (err) {
      console.error('[ServicePoints] error:', err);
      setServicePointsError(err.message);
      setServicePoints([]);
    } finally {
      setServicePointsLoading(false);
    }
  }, []);

  // Fetch delivery options from Sendcloud via Netlify / Vercel API
  const fetchDeliveryOptions = useCallback(async () => {
    setDeliveryLoading(true);
    setDeliveryError('');
    try {
      const info = customerInfoRef.current;
      const totalOrderValue = (subtotalCents / 100).toFixed(2);
      const resp = await fetch('/api/sendcloud-delivery-options', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weightGrams: totalWeightGrams || 500,
          totalOrderValue,
          toCountryCode: 'FR',
          toPostalCode: info.postalCode,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Erreur lors de la récupération des options de livraison');
      }
      setDeliveryOptions(data.options || []);
    } catch (err) {
      console.error('[Delivery] fetch error:', err);
      setDeliveryError(err.message);
      setDeliveryOptions([]);
    } finally {
      setDeliveryLoading(false);
    }
  }, [subtotalCents, totalWeightGrams]);

  // Fetch delivery options when entering the shipping step
  useEffect(() => {
    if (step === 'shipping' && deliveryOptions.length === 0 && !deliveryLoading && !deliveryError) {
      fetchDeliveryOptions();
    }
  }, [step, deliveryOptions.length, deliveryLoading, deliveryError, fetchDeliveryOptions]);

  const handleShippingOptionSelect = (opt) => {
    if (opt.price == null && !isFreeShipping) {
      setErrorMsg('Le tarif de cette livraison n’est pas encore configuré dans Sendcloud.');
      return;
    }

    const rawPriceCents = opt.price != null ? Math.round(opt.price * 100) : 0;
    const finalPriceCents = isFreeShipping ? 0 : rawPriceCents;
    const isRelais = isServicePointOption(opt);
    setErrorMsg('');

    setShippingInfo({
      shippingOptionCode: opt.shippingOptionCode,
      name: opt.name,
      carrier: opt.carrier,
      carrierCode: opt.carrierCode,
      deliveryMethod: opt.deliveryMethod || '',
      priceCents: finalPriceCents,
      isServicePoint: isRelais,
      servicePoint: null,
      pickupLocation: null,
    });

    if (isRelais) {
      const info = customerInfoRef.current;
      fetchServicePoints(opt.carrierCode || opt.carrier, info.postalCode);
    }
  };

  const handlePickupStoreSelect = (location) => {
    setShippingInfo({
      shippingOptionCode: 'pickup:store',
      name: 'Retrait en Institut (Click & Collect)',
      carrier: 'Mey Beauty',
      priceCents: 0,
      isServicePoint: false,
      servicePoint: null,
      pickupLocation: location,
    });
  };

  const handleShippingSubmit = () => {
    if (!shippingInfo) {
      setErrorMsg('Veuillez choisir un mode de livraison.');
      return;
    }
    if (shippingInfo.shippingOptionCode === 'pickup:store' && !shippingInfo.pickupLocation) {
      setErrorMsg('Veuillez sélectionner votre institut de retrait.');
      return;
    }
    if (shippingInfo.isServicePoint && !shippingInfo.servicePoint) {
      setErrorMsg('Veuillez sélectionner votre point relais / consigne dans la liste ci-dessous.');
      return;
    }
    setErrorMsg('');
    setStep('payment');
  };

  const updateField = (field, value) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
    customerInfoRef.current = { ...customerInfoRef.current, [field]: value };
  };

  // Search address using French government API
  const searchAddress = async (query) => {
    if (!query || query.length < 3) {
      setAddressSuggestions([]);
      setShowAddressSuggestions(false);
      return;
    }

    try {
      const resp = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(query)}&limit=5`);
      const data = await resp.json();
      setAddressSuggestions(data.features || []);
      setShowAddressSuggestions(true);
    } catch (err) {
      console.error('[Address API] error:', err);
      setAddressSuggestions([]);
    }
  };

  const handleAddressChange = (value) => {
    updateField('address', value);
    
    // Debounce API call
    if (addressSearchTimeout) clearTimeout(addressSearchTimeout);
    const timeout = setTimeout(() => searchAddress(value), 300);
    setAddressSearchTimeout(timeout);
  };

  const selectAddress = (feature) => {
    const props = feature.properties;
    updateField('address', props.name || '');
    updateField('city', props.city || '');
    updateField('postalCode', props.postcode || '');
    setShowAddressSuggestions(false);
    setAddressSuggestions([]);
  };

  // Load PayPal SDK and render button
  const loadPayPal = () => {
    if (!paypalClientId) return;
    if (window.paypal) {
      scheduleRender();
      return;
    }
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=EUR&intent=capture&locale=fr_FR`;
    script.async = true;
    script.onload = () => scheduleRender();
    script.onerror = () => setErrorMsg('Erreur chargement PayPal - vérifiez votre connexion');
    document.body.appendChild(script);
  };

  const scheduleRender = () => {
    if (renderTimeoutRef.current) clearTimeout(renderTimeoutRef.current);
    renderTimeoutRef.current = setTimeout(() => renderPayPal(), 100);
  };

  const renderPayPal = () => {
    if (!window.paypal) {
      setErrorMsg('SDK PayPal non chargé : vérifiez votre connexion.');
      return;
    }
    if (!paypalButtonRef.current) return;

    if (paypalButtonsRef.current) {
      try { paypalButtonsRef.current.close(); } catch (e) {}
      paypalButtonsRef.current = null;
    }
    paypalButtonRef.current.innerHTML = '';

    try {
      const buttons = window.paypal.Buttons({
        style: {
          layout: 'vertical',
          color: 'gold',
          shape: 'rect',
          label: 'paypal',
          height: 45
        },
        createOrder: (data, actions) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                currency_code: 'EUR',
                value: amountEuros,
                breakdown: {
                  item_total: { currency_code: 'EUR', value: amountEuros }
                }
              },
              description: 'Commande Mey Beauty',
              custom_id: 'MEY-' + Date.now()
            }],
            application_context: { shipping_preference: 'NO_SHIPPING' }
          });
        },
        onApprove: async (data, actions) => {
          setIsProcessing(true);
          try {
            const details = await actions.order.capture();
            if (details.status === 'COMPLETED') {
              onClose();
              onSuccess(amount, 'paypal', customerInfoRef.current);
            } else {
              setErrorMsg('Statut PayPal: ' + details.status);
              setIsProcessing(false);
            }
          } catch (err) {
            setErrorMsg('Erreur capture PayPal: ' + (err.message || 'Erreur inconnue'));
            setIsProcessing(false);
          }
        },
        onError: (err) => {
          setErrorMsg('Erreur PayPal: ' + (err.message || 'Erreur inconnue'));
          setIsProcessing(false);
        },
        onCancel: () => setIsProcessing(false)
      });

      paypalButtonsRef.current = buttons;
      buttons.render(paypalButtonRef.current).then(() => {
        setPaypalReady(true);
      }).catch((err) => {
        setErrorMsg('Erreur affichage bouton PayPal: ' + err.message);
        paypalButtonsRef.current = null;
      });
    } catch (err) {
      setErrorMsg('Erreur rendu PayPal: ' + err.message);
    }
  };

  useEffect(() => {
    if (paypalClientId && amount > 0) {
      loadPayPal();
    }
    return () => {
      if (renderTimeoutRef.current) clearTimeout(renderTimeoutRef.current);
      if (paypalButtonsRef.current) {
        try { paypalButtonsRef.current.close(); } catch (e) {}
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paypalClientId, amount]);

  // Re-render PayPal buttons when the user enters the PayPal step
  // (the container div only exists when step === 'paypal')
  useEffect(() => {
    if (step === 'paypal' && paypalClientId && amount > 0) {
      if (window.paypal) {
        scheduleRender();
      } else {
        loadPayPal();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, paypalClientId, amount]);

  const isFormValid = isCustomerFormValid();

  const stepTitle = {
    customer: 'Vos informations',
    shipping: 'Mode de livraison',
    payment: 'Mode de paiement',
    card: 'Paiement par carte',
    paypal: 'Paiement PayPal'
  }[step];

  const stepIndex = step === 'customer' ? 0 : step === 'shipping' ? 1 : 2;

  return (
    <div className="checkout-modal-overlay open" onClick={onClose}>
      <div className="checkout-modal checkout-modal-wide" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <aside className="checkout-modal-visual" aria-hidden="true">
          <img
            className="checkout-modal-visual-img"
            src="/Panier%20chic%20Mey%20Beauty%20Paris.png"
            alt=""
            loading="lazy"
          />
          <div className="checkout-modal-visual-veil" />
          <div className="checkout-modal-visual-top">
            <span className="checkout-modal-visual-brand">Mey Beauty</span>
            <span className="checkout-modal-visual-place">Paris</span>
          </div>
          <div className="checkout-modal-visual-bottom">
            <span className="checkout-modal-visual-label">Total de la commande</span>
            <span className="checkout-modal-visual-amount">{formatPriceEUR(amount)}</span>
          </div>
        </aside>

        <div className="checkout-modal-main">
          <div className="checkout-modal-header">
            <div className="checkout-modal-header-text">
              <span className="checkout-modal-kicker">Commande · Étape {stepIndex + 1} sur 3</span>
              <h3 className="checkout-modal-title">{stepTitle}</h3>
              <span className="checkout-modal-amount-mobile">{formatPriceEUR(amount)}</span>
            </div>
            <button type="button" className="checkout-modal-close" onClick={onClose} aria-label="Fermer">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="checkout-modal-body">
          {/* Step progress */}
          <div className="checkout-progress" aria-hidden="true">
            <div className="checkout-progress-labels">
              <span className={`checkout-progress-step${stepIndex === 0 ? ' current' : ''}${stepIndex > 0 ? ' done' : ''}`}>Informations</span>
              <span className={`checkout-progress-step${stepIndex === 1 ? ' current' : ''}${stepIndex > 1 ? ' done' : ''}`}>Livraison</span>
              <span className={`checkout-progress-step${stepIndex === 2 ? ' current' : ''}`}>Paiement</span>
            </div>
            <div className="checkout-progress-track">
              <span className="checkout-progress-fill" style={{ width: `${((stepIndex + 1) / 3) * 100}%` }} />
            </div>
          </div>

          {errorMsg && (
            <div className="cart-pay-alert cart-pay-alert-error">
              {errorMsg}
            </div>
          )}

          {/* Step 1: Customer information */}
          {(step === 'customer') && (
            <div className="checkout-step">
              <div className="checkout-customer-form">
                <div className="cart-form-row">
                  <div className="checkout-field">
                    <label className="checkout-field-label" htmlFor="checkout-firstname">Prénom</label>
                    <input
                      id="checkout-firstname"
                      type="text"
                      placeholder="Marie"
                      value={customerInfo.firstName}
                      onChange={(e) => updateField('firstName', e.target.value)}
                      className="cart-form-input"
                      autoComplete="given-name"
                    />
                  </div>
                  <div className="checkout-field">
                    <label className="checkout-field-label" htmlFor="checkout-lastname">Nom</label>
                    <input
                      id="checkout-lastname"
                      type="text"
                      placeholder="Dupont"
                      value={customerInfo.lastName}
                      onChange={(e) => updateField('lastName', e.target.value)}
                      className="cart-form-input"
                      autoComplete="family-name"
                    />
                  </div>
                </div>

                <div className="cart-form-row">
                  <div className="checkout-field">
                    <label className="checkout-field-label" htmlFor="checkout-email">Email</label>
                    <input
                      id="checkout-email"
                      type="email"
                      placeholder="marie@exemple.fr"
                      value={customerInfo.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="cart-form-input"
                      autoComplete="email"
                    />
                  </div>
                  <div className="checkout-field">
                    <label className="checkout-field-label" htmlFor="checkout-phone">Téléphone</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      placeholder="06 12 34 56 78"
                      value={customerInfo.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="cart-form-input"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="cart-form-row">
                  <div className="checkout-field checkout-field-full address-autocomplete-wrapper">
                    <label className="checkout-field-label" htmlFor="checkout-address">Adresse</label>
                    <input
                      id="checkout-address"
                      type="text"
                      placeholder="Commencez à taper votre adresse…"
                      value={customerInfo.address}
                      onChange={(e) => handleAddressChange(e.target.value)}
                      onBlur={() => setTimeout(() => setShowAddressSuggestions(false), 200)}
                      className="cart-form-input"
                      autoComplete="off"
                    />
                    {showAddressSuggestions && addressSuggestions.length > 0 && (
                      <div className="address-suggestions">
                        {addressSuggestions.map((feature, idx) => {
                          const props = feature.properties;
                          return (
                            <div
                              key={idx}
                              className="address-suggestion-item"
                              onClick={() => selectAddress(feature)}
                            >
                              <MapPin size={14} className="suggestion-icon" />
                              <div className="suggestion-content">
                                <div className="suggestion-name">{props.name}</div>
                                <div className="suggestion-meta">
                                  {props.postcode} {props.city}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="cart-form-row cart-form-row-city">
                  <div className="checkout-field">
                    <label className="checkout-field-label" htmlFor="checkout-city">Ville</label>
                    <input
                      id="checkout-city"
                      type="text"
                      placeholder="Viry-Châtillon"
                      value={customerInfo.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      className="cart-form-input"
                      autoComplete="address-level2"
                    />
                  </div>
                  <div className="checkout-field checkout-field-postal">
                    <label className="checkout-field-label" htmlFor="checkout-postal">Code postal</label>
                    <input
                      id="checkout-postal"
                      type="text"
                      placeholder="91170"
                      value={customerInfo.postalCode}
                      onChange={(e) => updateField('postalCode', e.target.value)}
                      className="cart-form-input"
                      inputMode="numeric"
                      autoComplete="postal-code"
                    />
                  </div>
                </div>

                <div className="cart-form-row">
                  <div className="checkout-field checkout-field-full">
                    <label className="checkout-field-label" htmlFor="checkout-complement">
                      Complément d'adresse <span className="checkout-field-optional">(optionnel)</span>
                    </label>
                    <input
                      id="checkout-complement"
                      type="text"
                      placeholder="Bâtiment, étage, digicode, apt…"
                      value={customerInfo.addressComplement || ''}
                      onChange={(e) => updateField('addressComplement', e.target.value)}
                      className="cart-form-input"
                    />
                  </div>
                </div>

                <div className="cart-form-row">
                  <div className="checkout-field checkout-field-full">
                    <label className="checkout-field-label" htmlFor="checkout-notes">
                      Instructions de livraison <span className="checkout-field-optional">(optionnel)</span>
                    </label>
                    <input
                      id="checkout-notes"
                      type="text"
                      placeholder="Ex : laisser le colis au gardien"
                      value={customerInfo.deliveryNotes || ''}
                      onChange={(e) => updateField('deliveryNotes', e.target.value)}
                      className="cart-form-input"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="cart-pay-main-btn"
                onClick={handleCustomerSubmit}
                disabled={isProcessing}
              >
                Continuer
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* Step 2: Shipping method selection */}
          {step === 'shipping' && (
            <div className="checkout-step">
              {deliveryLoading && (
                <div className="shipping-loading">
                  <Truck size={20} className="shipping-loading-icon" />
                  <span>Recherche des options de livraison…</span>
                </div>
              )}

              {deliveryError && !deliveryLoading && (
                <div className="cart-pay-alert cart-pay-alert-warning">
                  {deliveryError}
                </div>
              )}

              <div className="shipping-options-list">
                {/* 1. Click & Collect (Retrait en Institut Gratuit) */}
                <label
                  className={`shipping-option-card click-collect-card${shippingInfo?.shippingOptionCode === 'pickup:store' ? ' selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="shipping-option"
                    value="pickup:store"
                    checked={shippingInfo?.shippingOptionCode === 'pickup:store'}
                    onChange={() => handlePickupStoreSelect(selectedPickupInstitute)}
                  />
                  <span className="shipping-option-radio" />
                  <span className="shipping-option-content">
                    <span className="shipping-option-header">
                      <span className="shipping-option-name">Retrait en Institut (Click & Collect)</span>
                      <span className="shipping-option-price free">Gratuit</span>
                    </span>
                    <span className="shipping-option-meta">
                      <span className="shipping-option-carrier">Mey Beauty • Viry-Châtillon</span>
                      <span className="shipping-option-delay">Prêt sous 2h</span>
                    </span>
                  </span>
                </label>

                {/* Institute selector if Click & Collect is selected */}
                {shippingInfo?.shippingOptionCode === 'pickup:store' && (
                  <div className="pickup-institute-box">
                    <p className="pickup-institute-title">Choisissez votre institut de retrait :</p>
                    <div className="pickup-institute-list">
                      <label className={`pickup-institute-item${shippingInfo.pickupLocation === 'Mey Beauty · Place du Marché' ? ' selected' : ''}`}>
                        <input
                          type="radio"
                          name="pickup-inst-choice"
                          checked={shippingInfo.pickupLocation === 'Mey Beauty · Place du Marché'}
                          onChange={() => {
                            setSelectedPickupInstitute('Mey Beauty · Place du Marché');
                            handlePickupStoreSelect('Mey Beauty · Place du Marché');
                          }}
                        />
                        <span className="pickup-inst-radio" />
                        <div className="pickup-inst-text">
                          <strong>Mey Beauty · Place du Marché</strong>
                          <span>6 Place des Martyrs de Châteaubriant, 91170 Viry-Châtillon</span>
                        </div>
                      </label>
                      <label className={`pickup-institute-item${shippingInfo.pickupLocation === 'Mey Beauty · Boulevard Gabriel Péri' ? ' selected' : ''}`}>
                        <input
                          type="radio"
                          name="pickup-inst-choice"
                          checked={shippingInfo.pickupLocation === 'Mey Beauty · Boulevard Gabriel Péri'}
                          onChange={() => {
                            setSelectedPickupInstitute('Mey Beauty · Boulevard Gabriel Péri');
                            handlePickupStoreSelect('Mey Beauty · Boulevard Gabriel Péri');
                          }}
                        />
                        <span className="pickup-inst-radio" />
                        <div className="pickup-inst-text">
                          <strong>Mey Beauty · Boulevard Gabriel Péri</strong>
                          <span>Boulevard Gabriel Péri, 91170 Viry-Châtillon</span>
                        </div>
                      </label>
                    </div>
                  </div>
                )}

                {/* 2. Sendcloud Delivery Options */}
                {!deliveryLoading && deliveryOptions.length > 0 && deliveryOptions.map((opt) => {
                  const isSelected = shippingInfo?.shippingOptionCode === opt.shippingOptionCode;
                  const isRelais = isServicePointOption(opt);
                  const rawPriceCents = opt.price != null ? Math.round(opt.price * 100) : null;
                  const priceCents = isFreeShipping ? 0 : rawPriceCents;
                  const isUnavailable = opt.price == null && !isFreeShipping;
                  const leadTimeText = opt.leadTimeHours
                    ? (opt.leadTimeHours >= 24
                        ? `~${Math.ceil(opt.leadTimeHours / 24)} jour(s)`
                        : `~${opt.leadTimeHours}h`)
                    : null;

                  return (
                    <div key={opt.shippingOptionCode} className="shipping-option-item-group">
                      <label
                        className={`shipping-option-card${isSelected ? ' selected' : ''}${isUnavailable ? ' unavailable' : ''}`}
                        title={isUnavailable ? 'Tarif à configurer dans Sendcloud' : undefined}
                      >
                        <input
                          type="radio"
                          name="shipping-option"
                          value={opt.shippingOptionCode}
                          checked={isSelected}
                          disabled={isUnavailable}
                          onChange={() => handleShippingOptionSelect(opt)}
                        />
                        <span className="shipping-option-radio" />
                        <img
                          src={carrierLogoSrc(opt)}
                          alt={opt.carrier}
                          className="shipping-option-logo"
                          onError={(e) => {
                            if (!e.currentTarget.src.endsWith('/transporteurs/colis.svg')) {
                              e.currentTarget.src = '/transporteurs/colis.svg';
                            } else {
                              e.currentTarget.style.display = 'none';
                            }
                          }}
                        />
                        <span className="shipping-option-content">
                          <span className="shipping-option-header">
                            <span className="shipping-option-name">{opt.name}</span>
                            <span className="shipping-option-price">
                              {isFreeShipping ? (
                                <span className="free-shipping-tag">Offert</span>
                              ) : priceCents != null ? (
                                priceCents > 0 ? formatPriceEUR(priceCents) : 'Gratuit'
                              ) : (
                                'Tarif indisponible'
                              )}
                            </span>
                          </span>
                          <span className="shipping-option-meta">
                            {opt.carrier && <span className="shipping-option-carrier">{opt.carrier}</span>}
                            {leadTimeText && (
                              <span className="shipping-option-delay">
                                {leadTimeText}
                              </span>
                            )}
                          </span>
                        </span>
                      </label>

                      {/* Service Point (Point Relais) Picker when this option is selected */}
                      {isSelected && isRelais && (
                        <div className="service-point-picker-container">
                          <div className="service-point-picker-header">
                            <span className="service-point-picker-title">
                              <MapPin size={15} /> Points relais / consignes à proximité ({customerInfo.postalCode || '91170'}) :
                            </span>
                            {servicePointsLoading && <span className="service-point-loading-text">Recherche…</span>}
                          </div>

                          {servicePointsError && (
                            <div className="cart-pay-alert cart-pay-alert-warning">{servicePointsError}</div>
                          )}

                          {!servicePointsLoading && servicePoints.length === 0 && !servicePointsError && (
                            <p className="service-point-empty">Aucun point relais trouvé pour ce code postal.</p>
                          )}

                          {!servicePointsLoading && servicePoints.length > 0 && (
                            <div className="service-point-cards-grid">
                              {servicePoints.slice(0, 6).map((pt) => {
                                const isPtSelected = shippingInfo.servicePoint?.id === pt.id;
                                return (
                                  <div
                                    key={pt.id}
                                    className={`service-point-choice-card${isPtSelected ? ' selected' : ''}`}
                                    onClick={() => setShippingInfo(prev => ({
                                      ...prev,
                                      servicePoint: {
                                        id: pt.id,
                                        code: pt.code,
                                        name: pt.name,
                                        address: pt.address,
                                        postalCode: pt.postalCode,
                                        city: pt.city,
                                        carrier: pt.carrier,
                                      }
                                    }))}
                                  >
                                    <div className="service-point-choice-top">
                                      <div className={`service-point-choice-radio${isPtSelected ? ' checked' : ''}`}>
                                        {isPtSelected && <Check size={11} strokeWidth={3} />}
                                      </div>
                                      <div className="service-point-choice-name-wrap">
                                        <strong className="service-point-choice-name">{pt.name}</strong>
                                        {pt.isLocker && <span className="service-point-locker-badge">Consigne 24/7</span>}
                                      </div>
                                      {pt.distanceMeters && (
                                        <span className="service-point-choice-dist">
                                          {pt.distanceMeters < 1000 ? `${pt.distanceMeters} m` : `${(pt.distanceMeters / 1000).toFixed(1)} km`}
                                        </span>
                                      )}
                                    </div>
                                    <div className="service-point-choice-addr">
                                      {pt.address}, {pt.postalCode} {pt.city}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {shippingInfo.servicePoint && (
                            <div className="service-point-selected-summary">
                              <CheckCircle size={15} color="#065F46" />
                              <span>
                                Relais sélectionné : <strong>{shippingInfo.servicePoint.name}</strong> ({shippingInfo.servicePoint.address}, {shippingInfo.servicePoint.city})
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="shipping-actions">
                <button
                  type="button"
                  className="checkout-back-btn"
                  onClick={() => setStep('customer')}
                  disabled={isProcessing}
                >
                  ← Modifier mes informations
                </button>
                <button
                  type="button"
                  className="cart-pay-main-btn"
                  onClick={handleShippingSubmit}
                  disabled={isProcessing || !shippingInfo}
                >
                  Continuer vers le paiement
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment method selection */}
          {step === 'payment' && (
            <div className="checkout-step">
              <div className="pay-method-grid">
                <button
                  type="button"
                  className="pay-method-card"
                  onClick={() => setStep('card')}
                  disabled={isProcessing || amount === 0}
                >
                  <span className="pay-method-icon">
                    <CreditCard size={20} strokeWidth={1.8} />
                  </span>
                  <span className="pay-method-text">
                    <span className="pay-method-title">Carte bancaire</span>
                    <span className="pay-method-sub">Visa, Mastercard, Amex</span>
                  </span>
                  <ChevronRight size={18} className="pay-method-arrow" />
                </button>

                <button
                  type="button"
                  className="pay-method-card"
                  onClick={() => setStep('paypal')}
                  disabled={isProcessing || amount === 0 || !paypalClientId}
                >
                  <span className="pay-method-icon pay-method-icon-paypal">
                    <Wallet size={20} strokeWidth={1.8} />
                  </span>
                  <span className="pay-method-text">
                    <span className="pay-method-title">PayPal</span>
                    <span className="pay-method-sub">
                      {paypalClientId ? 'Paiement rapide et sécurisé' : 'Non configuré'}
                    </span>
                  </span>
                  <ChevronRight size={18} className="pay-method-arrow" />
                </button>
              </div>

              <button
                type="button"
                className="checkout-back-btn"
                onClick={() => setStep('shipping')}
                disabled={isProcessing}
              >
                ← Modifier la livraison
              </button>
            </div>
          )}

          {/* Card payment form */}
          {step === 'card' && (
            <div className="checkout-step">
              <CardPaymentForm
                amount={amount}
                isProcessing={isProcessing}
                setIsProcessing={setIsProcessing}
                setErrorMsg={setErrorMsg}
                onSuccess={(amt, method) => {
                  onClose();
                  onSuccess(amt, method, customerInfoRef.current);
                }}
                onCancel={() => setStep('payment')}
                customerInfo={customerInfo}
              />
              <button
                type="button"
                className="checkout-back-btn"
                onClick={() => setStep('payment')}
                disabled={isProcessing}
              >
                ← Choisir un autre mode de paiement
              </button>
            </div>
          )}

          {/* PayPal payment */}
          {step === 'paypal' && (
            <div className="checkout-step">
              <div className="checkout-paypal-wrap">
                {!paypalClientId ? (
                  <div className="cart-pay-alert cart-pay-alert-warning">
                    PayPal non configuré : Vérifiez VITE_PAYPAL_CLIENT_ID
                  </div>
                ) : (
                  <>
                    {!paypalReady && (
                      <div className="checkout-paypal-loading">
                        Chargement de PayPal…
                      </div>
                    )}
                    <div ref={paypalButtonRef} className="checkout-paypal-container" />
                  </>
                )}
              </div>
              <button
                type="button"
                className="checkout-back-btn"
                onClick={() => setStep('payment')}
                disabled={isProcessing}
              >
                ← Choisir un autre mode de paiement
              </button>
            </div>
          )}
        </div>

          <div className="checkout-modal-footer">
            <Lock size={12} />
            <span>Paiement 100% sécurisé · Connexion chiffrée</span>
          </div>
        </div>
      </div>
    </div>
  );
}