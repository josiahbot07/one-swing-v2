import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'shop',
        lazy: () => import('./pages/ShopPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'getting-started',
        lazy: () => import('./pages/GettingStartedPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'how-it-works',
        lazy: () => import('./pages/HowItWorksPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'academy',
        lazy: () => import('./pages/AcademyPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'product/:slug',
        lazy: () => import('./pages/ProductDetailPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'cart',
        lazy: () => import('./pages/CartPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'checkout',
        lazy: () => import('./pages/CheckoutPage').then((m) => ({ Component: m.default })),
      },
      {
        path: '*',
        lazy: () => import('./pages/NotFoundPage').then((m) => ({ Component: m.default })),
      },
    ],
  },
]);
