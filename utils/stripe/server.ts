'use server';

import { getErrorRedirect } from '@/utils/helpers';
import { Tables } from '@/types_db';

type Price = Tables<'prices'>;
type CheckoutResponse = { errorRedirect?: string; sessionId?: string };

// Retired direct provider entrypoints. Preserve previous payment records.
export async function checkoutWithStripe(
  _price: Price,
  redirectPath: string = '/account'
): Promise<CheckoutResponse> {
  return {
    errorRedirect: getErrorRedirect(
      redirectPath,
      'Billing is temporarily unavailable.',
      'The approved central payment integration is not active.'
    )
  };
}

export async function createStripePortal(currentPath: string) {
  return getErrorRedirect(
    currentPath,
    'Billing portal is temporarily unavailable.',
    'Contact support for existing subscription management.'
  );
}
