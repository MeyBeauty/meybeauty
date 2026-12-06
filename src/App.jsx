import AnnounceBar from './components/AnnounceBar.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import RecentPurchaseToast from './components/RecentPurchaseToast.jsx';
import WishlistWidget from './components/WishlistWidget.jsx';
import NoelWidget from './components/NoelWidget.jsx';
import { NOEL_ACTIVE as NOEL_ON, NOEL_PATH } from './data/noel.js';
import { SkeletonPage } from './components/SkeletonLoader.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import { useEffect, useState, lazy, Suspense } from 'react';
import { ToastProvider } from './context/ToastContext.jsx';
import { HelmetProvider } from 'react-helmet-async';
import { isRoutablePath, pageFromPath, navigate, legacyHashTarget } from './router.js';

// Lazy loading des pages pour performance
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const LegalPage = lazy(() => import('./pages/LegalPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const CGVPage = lazy(() => import('./pages/CGVPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage.jsx'));
const ShopPage = lazy(() => import('./pages/ShopPage.jsx'));
const NosInstitutsPage = lazy(() => import('./pages/NosInstitutsPage.jsx'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage.jsx'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const EventsPage = lazy(() => import('./pages/EventsPage.jsx'));
const NoelPage = lazy(() => import('./pages/NoelPage.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));

// Skeleton Loader - effet YouTube style shimmer
const PageLoader = () => <SkeletonPage />;

export default function App() {
  const [loc, setLoc] = useState(() => window.location.pathname + window.location.search);

  // Redirige les anciennes URL à hash vers les routes propres
  useEffect(() => {
    const target = legacyHashTarget(window.location.hash);
    if (target) {
      window.history.replaceState({}, '', target);
      setLoc(window.location.pathname + window.location.search);
    }
  }, []);

  // Navigation SPA : intercepte les clics sur les liens internes <a href="/...">
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (!isRoutablePath(url.pathname)) return;
      // Même page : comportement natif (ancres, rechargement)
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      e.preventDefault();
      window.history.pushState({}, '', url.pathname + url.search + url.hash);
      window.dispatchEvent(new PopStateEvent('popstate'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    const onPop = () => {
      setLoc(window.location.pathname + window.location.search);
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const pathname = loc.split('?')[0];
  const page = pageFromPath(pathname);

  // Offre de Noël terminée : /rituels-de-noel retombe sur l'accueil
  useEffect(() => {
    if (page === 'noel' && !NOEL_ON) {
      window.history.replaceState({}, '', '/');
      setLoc('/');
    }
  }, [page]);

  const serviceSlug = page === 'service'
    ? decodeURIComponent(pathname.slice('/service/'.length)) || 'visage'
    : 'visage';

  const isAdmin = page === 'admin';

  return (
    <ToastProvider>
      {isAdmin ? null : <AnnounceBar />}
      {isAdmin ? null : <Navbar />}
      {isAdmin ? null : <RecentPurchaseToast />}
      <Suspense fallback={<PageLoader />}>
        {page === 'about' ? (
          <AboutPage />
        ) : page === 'legal' ? (
          <LegalPage />
        ) : page === 'privacy' ? (
          <PrivacyPage />
        ) : page === 'cgv' ? (
          <CGVPage />
        ) : page === 'contact' ? (
          <ContactPage />
        ) : page === 'blog' ? (
          <BlogPage />
        ) : page === 'blog-detail' ? (
          <BlogDetailPage />
        ) : page === 'shop' ? (
          <ShopPage />
        ) : page === 'instituts' ? (
          <NosInstitutsPage />
        ) : page === 'service' ? (
          <ServiceDetailPage slug={serviceSlug} />
        ) : page === 'cart' ? (
          <CartPage />
        ) : page === 'events' ? (
          <EventsPage />
        ) : page === 'noel' && NOEL_ON ? (
          <NoelPage />
        ) : page === 'product' ? (
          <ProductDetailPage />
        ) : page === 'admin' ? (
          <AdminPage />
        ) : (
          <HomePage />
        )}
      </Suspense>
      {isAdmin ? null : <Footer />}
      {isAdmin ? null : <><CookieConsent /><WishlistWidget /><NoelWidget /></>}
    </ToastProvider>
  );
}
