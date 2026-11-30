export const checkoutSteps = [
  { number: 1, label: 'Cart Summary', to: '/cart' },
  { number: 2, label: 'Payment Method', to: '/cart/payment' },
  { number: 3, label: 'Review & Keys', to: '/cart/review' },
];

// cartStep is the number of completed steps, so a step is reachable
// once all the steps before it are done.
export const isStepUnlocked = (stepNumber: number, cartStep: number) =>
  stepNumber <= cartStep + 1;
