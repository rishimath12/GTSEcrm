"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { currency } from "@/lib/utils";

export function RevenueChart({
  data,
}: {
  data: { name: string; revenue: number; costs: number }[];
}) {
  return (
    <>
      <div
        className="chart"
        role="img"
        aria-label="Revenue and supplier costs for confirmed sample bookings. The same amounts are listed below."
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 14, right: 6, bottom: 0, left: -14 }}
          >
            <CartesianGrid
              strokeDasharray="3 4"
              vertical={false}
              stroke="#e8e8e8"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#707070" }}
            />
            <YAxis
              tickFormatter={(value: number) => `$${value / 100000}k`}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#707070" }}
            />
            <Tooltip
              formatter={(value) => currency(Number(value))}
              cursor={{ fill: "#f7f7f7" }}
            />
            <Bar
              name="Revenue"
              dataKey="revenue"
              fill="var(--primary)"
              radius={[5, 5, 0, 0]}
              maxBarSize={40}
              isAnimationActive={false}
            />
            <Bar
              name="Supplier costs"
              dataKey="costs"
              fill="var(--chart-costs)"
              radius={[5, 5, 0, 0]}
              maxBarSize={40}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-legend">
        <span>
          <i className="legend-revenue" />
          Revenue
        </span>
        <span>
          <i className="legend-costs" />
          Supplier costs
        </span>
      </div>
      <div className="sr-only">
        {data.map((entry) => (
          <p key={entry.name}>
            {entry.name}: revenue {currency(entry.revenue)}, supplier costs{" "}
            {currency(entry.costs)}.
          </p>
        ))}
      </div>
    </>
  );
}
