import { Transaction } from '../types';

/**
 * Simulates a Stripe payment process.
 * In a real app, this would use Stripe Elements and create a PaymentIntent on the backend.
 */
export const processPayment = async (
  type: 'one_time' | 'subscription', 
  amount: number, 
  itemId?: string
): Promise<Transaction> => {
  return new Promise((resolve, reject) => {
    // Simulate network latency for Stripe API
    setTimeout(() => {
      // 95% success rate simulation
      const isSuccess = Math.random() > 0.05;

      if (isSuccess) {
        resolve({
          id: `ch_${Math.random().toString(36).substr(2, 24)}`, // Mimic Stripe Charge ID
          type,
          amount,
          currency: 'CAD',
          date: new Date().toISOString(),
          status: 'succeeded',
          itemId
        });
      } else {
        reject(new Error("Payment declined. Please try another card."));
      }
    }, 2500);
  });
};

/**
 * Simulates subscription cancellation
 */
export const cancelSubscription = async (): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 1500);
    });
};