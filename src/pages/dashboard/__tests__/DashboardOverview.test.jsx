import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../../../context/AuthContext";
import { FoodProvider } from "../../../context/FoodContext";
import DashboardOverview from "../DashboardOverview";

function renderDashboard() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <FoodProvider>
          <DashboardOverview />
        </FoodProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("DashboardOverview (Integration Test)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders welcome message, metric cards, and recent food listings table", () => {
    renderDashboard();

    // Default demo user from AuthContext
    expect(screen.getByText(/Welcome back, Demo NGO Volunteer!/i)).toBeInTheDocument();
    expect(screen.getByText("Volunteer")).toBeInTheDocument();

    // Dashboard metric cards
    expect(screen.getByText("Total Listings")).toBeInTheDocument();
    expect(screen.getByText("Available for Rescue")).toBeInTheDocument();
    expect(screen.getByText("Portions Rescued")).toBeInTheDocument();

    // Recent listings table from FoodContext initial data
    expect(screen.getByText(/Recent Food Listings/i)).toBeInTheDocument();
    expect(screen.getByText("Vegetable Rice")).toBeInTheDocument();
  });

  test("shows role-specific banner and navigation link for Volunteer", () => {
    renderDashboard();

    expect(
      screen.getByText(/You are a Volunteer — accept donations and manage deliveries/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Go to My Dashboard/i })).toHaveAttribute(
      "href",
      "/dashboard/volunteer"
    );
  });
});
