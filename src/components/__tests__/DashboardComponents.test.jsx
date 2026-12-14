import { render, screen } from "@testing-library/react";
import DashboardCard from "../DashboardCard";
import DonationStatusBadge from "../DonationStatusBadge";
import StatusBadge from "../StatusBadge";

describe("Tested Dashboard Component Set (UI Tests)", () => {
  describe("DashboardCard", () => {
    test("renders icon, label, value, and optional sublabel", () => {
      render(
        <DashboardCard
          icon="🍱"
          label="Total Listings"
          value={12}
          highlight="highlight-green"
          sublabel="(active)"
        />
      );

      expect(screen.getByText("🍱")).toBeInTheDocument();
      expect(screen.getByText("Total Listings")).toBeInTheDocument();
      expect(screen.getByText("12")).toBeInTheDocument();
      expect(screen.getByText("(active)")).toBeInTheDocument();
    });

    test("applies highlight class when provided", () => {
      const { container } = render(
        <DashboardCard icon="✅" label="Completed" value={5} highlight="highlight-purple" />
      );
      expect(container.firstChild).toHaveClass("metric-card", "highlight-purple");
    });
  });

  describe("DonationStatusBadge", () => {
    test("renders status label with expected size styling", () => {
      render(<DonationStatusBadge status="Available" size="small" />);
      const badge = screen.getByText("Available");
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveStyle({ fontSize: "11px" });
    });

    test("falls back safely for unknown status values", () => {
      render(<DonationStatusBadge status="Pending Review" />);
      const badge = screen.getByText("Pending Review");
      expect(badge).toBeInTheDocument();
    });
  });

  describe("StatusBadge", () => {
    test("renders correct CSS modifier class for Available and Completed", () => {
      const { rerender } = render(<StatusBadge status="Available" />);
      expect(screen.getByText("Available")).toHaveClass("status-badge", "status-available");

      rerender(<StatusBadge status="Completed" />);
      expect(screen.getByText("Completed")).toHaveClass("status-badge", "status-completed");
    });
  });
});
