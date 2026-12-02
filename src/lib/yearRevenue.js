import { getRevenueThisYear } from '@/lib/dashboardCockpit';
import { fetchUserIncomes, sumIncomesForYear } from '@/lib/incomePersistence';
import { isLocalAdminEnabled, listLocal } from '@/lib/localAdmin/session';

/** Omzet dit kalenderjaar: facturen (excl. btw, op factuurdatum) + losse inkomsten. */
export async function fetchRegisteredYearRevenue(client, userId, now = new Date()) {
  if (isLocalAdminEnabled()) {
    const invoices = listLocal('invoices').map((row) => ({
      invoiceDate: row.invoiceDate || row.invoice_date,
      total_excl: row.total_excl,
    }));
    const incomes = await fetchUserIncomes(client, userId).catch(() => []);
    return getRevenueThisYear(invoices, now) + sumIncomesForYear(incomes, now);
  }
  const [invRes, incomes] = await Promise.all([
    client.from('invoices').select('invoice_date, total_excl').eq('user_id', userId),
    fetchUserIncomes(client, userId).catch(() => []),
  ]);

  if (invRes.error) throw invRes.error;

  const invoices = (invRes.data || []).map((row) => ({
    invoiceDate: row.invoice_date,
    total_excl: row.total_excl,
  }));

  return getRevenueThisYear(invoices, now) + sumIncomesForYear(incomes, now);
}
