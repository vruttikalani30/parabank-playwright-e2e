import { APIRequestContext } from '@playwright/test';

// Uses the same session as the browser when called with page.request
export const findTransactionByAmount = async (
  request: APIRequestContext,
  accountId: string,
  amount: string
) => {
  return request.get(
    `services_proxy/bank/accounts/${accountId}/transactions/amount/${amount}?timeout=30000`,
    { headers: { Accept: 'application/json' } }
  );
};
