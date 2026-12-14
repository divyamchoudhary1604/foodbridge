import { memo } from "react";

/**
 * DashboardCard – reusable metric card for dashboards.
 * Wrapped in React.memo to prevent unnecessary re-renders when props are unchanged.
 */
function DashboardCard({ icon, label, value, highlight = "", sublabel = "" }) {
  return (
    <div className={`metric-card ${highlight}`}>
      <div className="metric-icon">{icon}</div>
      <div className="metric-info">
        <span className="metric-label">{label}</span>
        <span className="metric-value">{value}</span>
        {sublabel && <span className="metric-sublabel">{sublabel}</span>}
      </div>
    </div>
  );
}

export default memo(DashboardCard);
