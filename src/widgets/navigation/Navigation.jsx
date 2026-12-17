import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  ListOrdered,
  Square,
  Map as MapIcon,
  ShoppingCart,
  Store as StoreIcon,
} from 'lucide-react';
import { LanguageSwitcher } from '@/widgets/language-switcher/LanguageSwitcher.jsx';
import { useExamStore } from '@/shared/store/useExamStore.js';

export function Navigation() {
  const { t } = useTranslation();

  const cartCount = useExamStore((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  );

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="header">
      <nav className="container nav">
        <NavLink to="/" end className={linkClass}>
          <Home size={16} />
          {t('nav.home')}
        </NavLink>

        <NavLink to="/pagination" className={linkClass}>
          <ListOrdered size={16} />
          {t('nav.pagination')}
        </NavLink>

        <NavLink to="/modal" className={linkClass}>
          <Square size={16} />
          {t('nav.modal')}
        </NavLink>

        <NavLink to="/map" className={linkClass}>
          <MapIcon size={16} />
          {t('nav.map')}
        </NavLink>

        <NavLink to="/cart" className={linkClass}>
          <ShoppingCart size={16} />
          {t('nav.cart')}
          {cartCount > 0 ? <span className="badge">{cartCount}</span> : null}
        </NavLink>

        <NavLink to="/store" className={linkClass}>
          <StoreIcon size={16} />
          {t('nav.store')}
        </NavLink>

        <LanguageSwitcher />
      </nav>
    </header>
  );
}
