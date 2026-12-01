import { CircleDollarSign, Percent, TrendingUp, Wallet } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable } from "@/components/shared/data-table";
import { financialSummary } from "@/features/bookings/calculations";
import { bookings } from "@/lib/mock-data";
import { currency } from "@/lib/utils";
export const metadata = { title: "Reports & financials" };
export default function ReportsPage() {
  const summary = financialSummary(bookings);
  return (
    <>
      <PageHeader
        eyebrow="MANAGEMENT WORKSPACE"
        title="Reports & financials"
        description="A clear view of confirmed revenue, direct costs, and gross profit."
      />
      <div className="stats-grid">
        <StatCard
          title="Revenue"
          value={currency(summary.revenueCents)}
          detail="Confirmed sample bookings"
          icon={CircleDollarSign}
        />
        <StatCard
          title="Supplier costs"
          value={currency(summary.supplierCostCents)}
          detail="All direct supplier cost items"
          icon={Wallet}
        />
        <StatCard
          title="Gross profit"
          value={currency(summary.grossProfitCents)}
          detail="Revenue less supplier costs"
          icon={TrendingUp}
        />
        <StatCard
          title="Gross margin"
          value={`${summary.grossMargin.toFixed(1)}%`}
          detail="Gross profit divided by revenue"
          icon={Percent}
        />
      </div>
      <DataTable
        title="Confirmed-booking financials"
        columns={[
          "Booking ID",
          "Experience",
          "Revenue",
          "Supplier costs",
          "Gross profit",
        ]}
        rows={bookings
          .filter((booking) => booking.status === "Confirmed")
          .map((booking) => {
            const item = financialSummary([booking]);
            return {
              id: booking.id,
              cells: [
                booking.id,
                booking.event,
                currency(item.revenueCents),
                currency(item.supplierCostCents),
                currency(item.grossProfitCents),
              ],
            };
          })}
      />
      <div className="info-strip">
        All-time sample portfolio. Monthly filters and PDF/CSV exports are not
        implemented. These figures exclude tax, refunds, fees, and payment
        timing; accounting rules still need GTSE approval.
      </div>
    </>
  );
}
