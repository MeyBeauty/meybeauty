/**
 * Stripe Card Payment Form Component
 * Production-ready integration using official @stripe/react-stripe-js
 */

import { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Lock } from 'lucide-react';
import { formatPriceEUR } from '../data/products.js';

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '14px',
      color: '#523A28',
      fontFamily: '"Inter", sans-serif',
      '::placeholder': { color: '#8B7355' },
      backgroundColor: 'transparent'
    },
    invalid: {
      color: '#dc2626',
      iconColor: '#dc2626'
    }
  }
};

const STRIPE_PK = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

export function CardPaymentForm({ amount, isProcessing, setIsProcessing, setErrorMsg, onSuccess, onCancel, customerInfo }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isReady, setIsReady] = useState(false);
  const [loadTimeout, setLoadTimeout] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoadTimeout(true);
      const hasScript = !!document.querySelector('script[src*="js.stripe.com"]');
      const winStripe = typeof window.Stripe !== 'undefined';
      console.error('[Stripe] Formulaire non prêt après 12s', {
        cle: STRIPE_PK ? STRIPE_PK.slice(0, 8) + '...' : 'ABSENTE',
        scriptCharge: hasScript,
        windowStripe: winStripe,
      });
    }, 12000);
    return () => clearTimeout(t);
  }, []);

  if (!STRIPE_PK) {
    return (
      <div className="cart-form">
        <p style={{ color: '#b91c1c', fontSize: '14px', marginBottom: '12px' }}>
          Le paiement par carte est indisponible (clé Stripe non configurée). Choisissez un autre mode de paiement ou contactez-nous.
        </p>
        <button type="button" className="cart-form-close" onClick={onCancel}>✕</button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      setErrorMsg('Stripe non initialisé');
      return;
    }

    setIsProcessing(true);
    setErrorMsg('');

    try {
      const cardElement = elements.getElement(CardElement);
      
      // Create PaymentMethod
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: customerInfo?.firstName && customerInfo?.lastName
            ? `${customerInfo.firstName} ${customerInfo.lastName}`
            : 'Client Mey Beauty',
          email: customerInfo?.email || '',
          phone: customerInfo?.phone || '',
          address: {
            line1: customerInfo?.address || '',
            city: customerInfo?.city || '',
            postal_code: customerInfo?.postalCode || ''
          }
        }
      });

      if (error) {
        setErrorMsg(error.message);
        setIsProcessing(false);
        return;
      }

      console.log('[STRIPE] PaymentMethod created:', paymentMethod.id);

      // Call backend to create PaymentIntent
      const response = await fetch('/api/stripe-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amount,
          currency: 'eur',
          paymentMethodId: paymentMethod.id,
          description: 'Commande Mey Beauty'
        })
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.message || 'Erreur de paiement');
        setIsProcessing(false);
        return;
      }

      // Handle 3D Secure if needed
      if (result.requiresAction && result.clientSecret) {
        const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(result.clientSecret);

        if (confirmError) {
          setErrorMsg(confirmError.message);
          setIsProcessing(false);
          return;
        }

        if (paymentIntent.status === 'succeeded') {
          console.log('[STRIPE] Payment succeeded:', paymentIntent.id);
          onSuccess(amount, 'stripe', customerInfo);
        } else {
          setErrorMsg('Statut: ' + paymentIntent.status);
          setIsProcessing(false);
        }
      } else if (result.success) {
        console.log('[STRIPE] Payment succeeded:', result.paymentIntentId);
        onSuccess(amount, 'stripe', customerInfo);
      } else {
        setErrorMsg('Réponse inattendue');
        setIsProcessing(false);
      }

    } catch (err) {
      console.error('[STRIPE] Error:', err);
      setErrorMsg(err.message || 'Erreur de paiement');
      setIsProcessing(false);
    }
  };

  return (
    <div className="cart-stripe-container">
      <div className="cart-stripe-header">
        <Lock size={14} />
        <span>Paiement sécurisé par carte</span>
        <button 
          type="button" 
          className="cart-form-close"
          onClick={onCancel}
        >
          ✕
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="cart-card-element">
          <CardElement 
            options={CARD_ELEMENT_OPTIONS}
            onReady={() => setIsReady(true)}
          />
        </div>
        
        {!isReady && (
          <div style={{ fontSize: '13px', color: loadTimeout ? '#b91c1c' : '#8B7355', marginBottom: '12px' }}>
            {loadTimeout
              ? `Le formulaire de paiement ne charge pas. Vérifiez votre connexion ou désactivez votre bloqueur de publicité, puis réessayez. (${typeof window !== 'undefined' && typeof window.Stripe !== 'undefined' ? 'INIT_STRIPE' : 'SCRIPT_BLOQUE'})`
              : 'Chargement du formulaire...'}
          </div>
        )}
        
        <button
          type="submit"
          className="cart-pay-btn stripe"
          disabled={isProcessing || !isReady || !stripe}
          style={{ marginBottom: 0 }}
        >
          <span className="cart-pay-icon"><Lock size={16} /></span>
          <span className="cart-pay-label">
            {isProcessing ? 'Traitement...' : `Payer ${formatPriceEUR(amount)}`}
          </span>
        </button>
      </form>
    </div>
  );
}
