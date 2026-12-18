import { FiTrash2 } from 'react-icons/fi';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { clearCart, removeItem } from '../../../features/cart/cartSlice';
import { useCart } from '../../../features/cart/useCart';
import CartGameCard from './components/CartGameCard/CartGameCard';
import styles from './CartPage.module.css';

function CartPage() {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);
  const { lines: cartLines, isLoading, isError, refetch } = useCart();

  if (isLoading) {
    return (
      <div className={styles.emptyCart} role='status'>
        <h2>Loading your cart...</h2>
      </div>
    );
  }

  if (isError) {
    return (
      <section className={styles.emptyCart} role='alert'>
        <h2>Unable to load your cart</h2>
        <p>Please try again in a moment.</p>
        <button type='button' onClick={() => refetch()}>
          Try again
        </button>
      </section>
    );
  }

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
            onClick={() => {
              if (!isLoggedIn) dispatch(clearCart());
            }}
            disabled={isLoggedIn}
          >
            <FiTrash2 aria-hidden='true' />
            <span>Clear cart</span>
          </button>

          {cartLines.map((line) => (
            <CartGameCard
              game={line.game}
              edition={line.edition}
              availabilityReason={line.availabilityReason}
              onRemove={() => {
                if (!isLoggedIn) {
                  dispatch(
                    removeItem({
                      id: line.game.id,
                      editionId: line.edition.id,
                    }),
                  );
                }
              }}
              isRemoving={isLoggedIn}
              key={line.cartItemId ?? `${line.game.id}-${line.edition.id}`}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default CartPage;
