import { Fragment } from 'react';
import { NavLink } from 'react-router';
import { FiCheck, FiMinus } from 'react-icons/fi';

import { useAppSelector } from '../../../../app/hooks';
import { selectCartCount } from '../../../../features/cart/cartSelectors';
import { checkoutSteps, isStepUnlocked } from '../../../../extras/checkoutSteps';
import styles from './CheckoutHeader.module.css';

function CheckoutHeader() {
  const itemCount = useAppSelector(selectCartCount);
  const cartStep = useAppSelector((state) => state.cart.cartStep);

  return (
    <header className={styles.header}>
      <div className={styles.titleSection}>
        <div className={styles.eyebrow}>
          <span>CHECKOUT PROTOCOL</span>
          <span className={styles.slash}>/</span>
          <span className={styles.status}>SESSION ACTIVE</span>
        </div>

        <div className={styles.titleRow}>
          <h1 className={styles.title}>Shopping Cart</h1>
          <span className={styles.itemBadge}>
            {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
          </span>
        </div>
      </div>

      <nav className={styles.stepper} aria-label='Checkout progress'>
        {checkoutSteps.map((step, index) => {
          const isCompleted = step.number <= cartStep;
          const content = (
            <>
              <span className={styles.stepNumber}>
                {isCompleted ? <FiCheck aria-hidden='true' /> : step.number}
              </span>
              <span className={styles.stepLabel}>{step.label}</span>
            </>
          );

          return (
            <Fragment key={step.number}>
              {isStepUnlocked(step.number, cartStep) ? (
                <NavLink
                  to={step.to}
                  end={index === 0}
                  className={({ isActive }) =>
                    `${styles.step} ${isActive ? styles.active : ''} ${
                      isCompleted ? styles.completed : ''
                    }`
                  }
                >
                  {content}
                </NavLink>
              ) : (
                <span
                  className={`${styles.step} ${styles.disabled}`}
                  aria-disabled='true'
                >
                  {content}
                </span>
              )}

              {index !== checkoutSteps.length - 1 && (
                <FiMinus className={styles.separator} aria-hidden='true' />
              )}
            </Fragment>
          );
        })}
      </nav>
    </header>
  );
}

export default CheckoutHeader;
