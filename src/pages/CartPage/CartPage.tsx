import { FiTrash2 } from 'react-icons/fi';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { clearCart } from '../../features/cart/cartSlice';
import CartGameCard from './components/CartGameCard/CartGameCard';
import { games } from '../../extras/dummy_data';
import styles from './CartPage.module.css';

function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  return (
    <div className={styles.cartItems}>
      {cartItems.length === 0 ? (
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

          {cartItems.map((item) => {
            const game = games.find(
              (currentGame) => currentGame.id === item.id,
            );

            return game ? (
              <CartGameCard
                item={item}
                game={game}
                key={`${item.id}-${item.editionId}`}
              />
            ) : null;
          })}
        </>
      )}
    </div>
  );
}

export default CartPage;
