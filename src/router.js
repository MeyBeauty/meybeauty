// Routeur interne (History API) — URLs propres pour le SEO

export const ROUTES = {
  home: '/',
  about: '/a-propos',
  instituts: '/nos-instituts',
  shop: '/boutique',
  product: '/produit',
  events: '/evenements',
  blog: '/blog',
  cart: '/panier',
  contact: '/contact',
  noel: '/rituels-de-noel',
  legal: '/mentions-legales',
  privacy: '/politique-de-confidentialite',
  cgv: '/cgv',
  admin: '/admin',
};

const ROUTE_PREFIXES = [
  '/a-propos',
  '/nos-instituts',
  '/boutique',
  '/produit',
  '/service',
  '/evenements',
  '/blog',
  '/panier',
  '/contact',
  '/rituels-de-noel',
  '/mentions-legales',
  '/politique-de-confidentialite',
  '/cgv',
  '/admin',
];

export function isRoutablePath(pathname) {
  if (pathname === '/') return true;
  return ROUTE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function pageFromPath(pathname) {
  if (pathname.startsWith('/service/')) return 'service';
  if (pathname.startsWith('/blog/')) return 'blog-detail';
  switch (pathname) {
    case '/a-propos': return 'about';
    case '/nos-instituts': return 'instituts';
    case '/boutique': return 'shop';
    case '/produit': return 'product';
    case '/evenements': return 'events';
    case '/blog': return 'blog';
    case '/panier': return 'cart';
    case '/contact': return 'contact';
    case '/rituels-de-noel': return 'noel';
    case '/mentions-legales': return 'legal';
    case '/politique-de-confidentialite': return 'privacy';
    case '/cgv': return 'cgv';
    default:
      if (pathname.startsWith('/admin')) return 'admin';
      return 'home';
  }
}

// Navigation SPA : pushState + événement popstate pour réveiller l'app
export function navigate(to) {
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

// Anciennes URL à hash → nouvelles routes (liens externes, favoris, Planity)
const LEGACY_BASE = {
  '#home': '/',
  '#about': '/a-propos',
  '#about-services': '/a-propos#about-services',
  '#instituts': '/nos-instituts',
  '#shop': '/boutique',
  '#product': '/produit',
  '#events': '/evenements',
  '#blog': '/blog',
  '#blog-detail': '/blog',
  '#cart': '/panier',
  '#contact': '/contact',
  '#rituels-noel': '/rituels-de-noel',
  '#rituels-de-noel-mey-beauty': '/rituels-de-noel',
  '#legal': '/mentions-legales',
  '#privacy': '/politique-de-confidentialite',
  '#cgv': '/cgv',
  '#admin': '/admin',
};

export function legacyHashTarget(hash) {
  if (!hash || hash.length < 2) return null;
  const qIdx = hash.indexOf('?');
  const base = qIdx >= 0 ? hash.slice(0, qIdx) : hash;
  const query = qIdx >= 0 ? hash.slice(qIdx) : '';
  if (base.startsWith('#service/')) return `/service/${base.slice(9)}${query}`;
  if (base.startsWith('#blog-detail/')) return `/blog/${base.slice(13)}${query}`;
  const mapped = LEGACY_BASE[base];
  return mapped ? `${mapped}${query}` : null;
}
