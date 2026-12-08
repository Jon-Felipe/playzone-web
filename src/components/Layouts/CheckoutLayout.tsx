import { Navigate, Outlet, useLocation } from 'react-router';

import { useAppSelector } from '../../app/hooks';
import { checkoutSteps, isStepUnlocked } from '../../extras/checkoutSteps';
import CheckoutHeader from '../../pages/Checkout/components/CheckoutHeader/CheckoutHeader';
import OrderSummary from '../../pages/Checkout/components/OrderSummary/OrderSummary';
import styles from './CheckoutLayout.module.css';

function CheckoutLayout() {
  const { pathname } = useLocation();
  const cartStep = useAppSelector((state) => state.cart.cartStep);
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);
  const currentStep = checkoutSteps.find((step) => step.to === pathname);

  if (currentStep && currentStep.number > 1 && !isLoggedIn) {
    const searchParams = new URLSearchParams();
    searchParams.set('returnTo', pathname);
    const encodedParams = Array.from(searchParams.entries())
      .map(
        ([key, value]) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
      )
      .join('&');

    return <Navigate to={`/login?${encodedParams}`} replace />;
  }

  if (currentStep && !isStepUnlocked(currentStep.number, cartStep)) {
    return <Navigate to='/cart' replace />;
  }

  return (
    <div className={styles.layout}>
      <CheckoutHeader />
      <div className={styles.content}>
        <main className={styles.main}>
          <Outlet />
        </main>
        <OrderSummary />
      </div>
    </div>
  );
}

export default CheckoutLayout;
