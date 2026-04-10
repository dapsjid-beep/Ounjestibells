
import { RouteObject } from 'react-router-dom';
import HomePage from '../pages/home/page';
import AboutPage from '../pages/about/page';
import MenuPage from '../pages/menu/page';
import CheckoutPage from '../pages/checkout/page';
import NotFound from '../pages/NotFound';
import AdminPage from '../pages/admin/page';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/menu',
    element: <MenuPage />,
  },
  {
    path: '/checkout',
    element: <CheckoutPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
  {
    path: '/admin',
    element: <AdminPage />,
  },
];

export default routes;
