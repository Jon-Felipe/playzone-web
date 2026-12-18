import { Link, useLocation } from 'react-router';
import {
  FiArrowRight,
  FiCreditCard,
  FiLock,
  FiShield,
  FiZap,
} from 'react-icons/fi';
import { FaApplePay, FaCcVisa, FaCcMastercard, FaPaypal } from 'react-icons/fa';

import { useAppDispatch, useAppSelector } from '../../../../app/hooks';
import { useCart } from '../../../../features/cart/useCart';
import { completeStep } from '../../../../features/cart/cartSlice';
import { formatPrice } from '../../../../extras/helpers';
import styles from './OrderSummary.module.css';

const benefits = [
  {
    icon: FiShield,
    text: '14-day automated refund policy applies',
    color: 'green',
  },
  {
    icon: FiZap,
    text: 'Direct library assignment & global keys',
    color: 'cyan',
  },
  {
    icon: FiLock,
    text: '256-bit TLS encrypted transaction',
    color: 'purple',
  },
] as const;

const proceedRoutes: Record<
  string,
  { label: string; to: string; completes?: number }
> = {
  '/cart': { label: 'Proceed to Payment', to: '/cart/payment', completes: 1 },
  '/cart/payment': { label: 'Review Order', to: '/cart/review', completes: 2 },
  '/cart/review': { label: 'Complete Purchase', to: '/cart/review' },
};

function getLoginUrl(returnTo: string) {
  const searchParams = new URLSearchParams();
  searchParams.set('returnTo', returnTo);

  const encodedParams = Array.from(searchParams.entries())
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
    )
    .join('&');

  return `/login?${encodedParams}`;
}

function OrderSummary() {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);
  const {
    itemCount,
    subtotal,
    discount,
    tax,
    total,
    xp,
    hasUnavailableItems,
  } = useCart();
  const action = proceedRoutes[pathname] ?? proceedRoutes['/cart'];
  const isCartEmpty = itemCount === 0;
  const requiresLogin = !isCartEmpty && !isLoggedIn;
  const actionLabel = requiresLogin ? 'Sign in to Continue' : action.label;

  return (
    <aside className={styles.orderSummary}>
      <div className={styles.header}>
        <div>
          <span>CHECKOUT SUMMARY</span>
          <h2>Order Summary</h2>
        </div>
        <FiCreditCard aria-hidden='true' />
      </div>

      <div className={styles.lines}>
        <div>
          <span>Items ({itemCount})</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>
        {discount > 0 && (
          <div>
            <span>Discount</span>
            <strong>-{formatPrice(discount)}</strong>
          </div>
        )}
        <div>
          <span>Estimated sales tax</span>
          <strong>{formatPrice(tax)}</strong>
        </div>
        <div className={styles.xpRow}>
          <span>
            <FiZap aria-hidden='true' />
            Playzone XP earned
          </span>
          <strong>+{xp.toLocaleString()} XP</strong>
        </div>
      </div>

      <div className={styles.totalRow}>
        <span>Total Due</span>
        <strong>{formatPrice(total)}</strong>
      </div>

      {isCartEmpty || hasUnavailableItems ? (
        <button
          type='button'
          className={styles.proceedButton}
          disabled
        >
          {hasUnavailableItems ? 'Resolve unavailable items' : action.label}
          <FiArrowRight aria-hidden='true' />
        </button>
      ) : (
        <Link
          to={requiresLogin ? getLoginUrl('/cart/payment') : action.to}
          className={styles.proceedButton}
          onClick={() => {
            if (action.completes) dispatch(completeStep(action.completes));
          }}
        >
          {actionLabel}
          <FiArrowRight aria-hidden='true' />
        </Link>
      )}

      <div className={styles.payments}>
        <span>Accepted payments</span>
        <div>
          <FaCcVisa aria-label='Visa' />
          <FaCcMastercard aria-label='Mastercard' />
          <FaPaypal aria-label='PayPal' />
          <FaApplePay aria-label='Apple Pay' />
        </div>
      </div>

      <div className={styles.benefits}>
        {benefits.map(({ icon: Icon, text, color }) => (
          <div className={styles.benefit} key={text}>
            <Icon
              className={`${styles.benefitIcon} ${styles[color]}`}
              aria-hidden='true'
            />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default OrderSummary;
