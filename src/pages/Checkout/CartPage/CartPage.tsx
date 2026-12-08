import { FiTrash2 } from 'react-icons/fi';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { selectCartLines } from '../../../features/cart/cartSelectors';
import { clearCart } from '../../../features/cart/cartSlice';
import CartGameCard from './components/CartGameCard/CartGameCard';
import styles from './CartPage.module.css';

function CartPage() {
  const dispatch = useAppDispatch();
  const cartLines = useAppSelector(selectCartLines);

  return (
    <div className={styles.cartItems}>
      {cartLines.length === 0 ? (
        <section className={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <p>Explore the store and add a game to get started.</p>
        </section>
      ) : (
        <>
          <button
            type='button'
            className={styles.clearButton}
            onClick={() => dispatch(clearCart())}
          >
            <FiTrash2 aria-hidden='true' />
            <span>Clear cart</span>
          </button>

          {cartLines.map(({ item, game, edition }) => (
            <CartGameCard
              item={item}
              game={game}
              edition={edition}
              key={`${item.id}-${item.editionId}`}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default CartPage;
