import { Route, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/home/HomePage.jsx';
import { PaginationPage } from '@/pages/pagination/PaginationPage.jsx';
import { ModalPage } from '@/pages/modal/ModalPage.jsx';
import { MapPage } from '@/pages/map/MapPage.jsx';
import { CartPage } from '@/pages/cart/CartPage.jsx';
import { StorePage } from '@/pages/store/StorePage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pagination" element={<PaginationPage />} />
      <Route path="/modal" element={<ModalPage />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/store" element={<StorePage />} />
      <Route path="*" element={<p>404</p>} />
    </Routes>
  );
}
