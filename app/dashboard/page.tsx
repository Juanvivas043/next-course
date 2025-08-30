import { lusitana } from "../ui/fonts";
import RevenueChart from "../ui/dashboard/revenue-chart";
import LatestInvoices from "../ui/dashboard/latest-invoices";
import Card from "../ui/dashboard/cards";
import { fetchCardData, fetchLatestInvoices } from "../lib/data";
import { Suspense } from "react";
import { RevenueChartSkeleton } from "../ui/skeletons";


export default async function Page() {
  const Invoices = await fetchCardData()
  const latestInvoices = await fetchLatestInvoices()

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Collected" value={Invoices.totalPaidInvoices} type="collected" />
        <Card title="Pending" value={Invoices.totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={Invoices.numberOfInvoices} type="invoices" />
        <Card title="Total Customers" value={Invoices.numberOfCustomers} type="customers" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton/>}>
          <RevenueChart/>
        </Suspense>
        <LatestInvoices latestInvoices={latestInvoices}/>
      </div>
    </main>
  );
}