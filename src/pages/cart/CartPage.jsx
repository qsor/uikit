import { useTranslation } from 'react-i18next';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/shared/ui/button/Button.jsx';
import { PRODUCTS } from '@/entities/product/model/products.js';
import { useExamStore } from '@/shared/store/useExamStore.js';

export function CartPage() {
  const { t } = useTranslation();

  const cart = useExamStore((state) => state.cart);
  const addToCart = useExamStore((state) => state.addToCart);
  const changeQuantity = useExamStore((state) => state.changeQuantity);
  const removeFromCart = useExamStore((state) => state.removeFromCart);
  const clearCart = useExamStore((state) => state.clearCart);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="page">
      <h1>{t('cart.title')}</h1>

      <div className="cards">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="card">
            <p className="card-name">{t(`products.${product.id}`)}</p>
            <p className="muted">{product.price} ₽</p>
            <Button onClick={() => addToCart(product)}>
              <Plus size={16} />
              {t('cart.add')}
            </Button>
          </div>
        ))}
      </div>

      <h2>{t('cart.items')}</h2>

      {cart.length === 0 ? (
        <p className="muted">{t('cart.empty')}</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-row">
                <span>{t(`products.${item.id}`)}</span>

                <span className="cart-controls">
                  <Button
                    variant="ghost"
                    ariaLabel="-"
                    onClick={() => changeQuantity(item.id, -1)}
                  >
                    <Minus size={14} />
                  </Button>
                  <span className="cart-qty">{item.quantity}</span>
                  <Button
                    variant="ghost"
                    ariaLabel="+"
                    onClick={() => changeQuantity(item.id, 1)}
                  >
                    <Plus size={14} />
                  </Button>
                  <Button
                    variant="ghost"
                    ariaLabel={t('cart.remove')}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </span>

                <span className="muted">{item.price * item.quantity} ₽</span>
              </li>
            ))}
          </ul>

          <div className="row cart-footer">
            <p>
              <strong>{t('cart.total')}:</strong> {total} ₽
            </p>
            <Button variant="ghost" onClick={clearCart}>
              <Trash2 size={16} />
              {t('cart.clear')}
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
