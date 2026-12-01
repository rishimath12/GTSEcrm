import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  title,
  value,
  detail,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="stat-card" aria-label={title}>
      <div className="stat-label">
        {title}
        <span className="stat-icon">
          <Icon size={18} />
        </span>
      </div>
      <strong className="stat-value">{value}</strong>
      <p>{detail}</p>
    </Card>
  );
}
