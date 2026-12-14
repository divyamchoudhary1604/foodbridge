import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../../context/AuthContext";
import { ToastProvider } from "../../context/ToastContext";
import Register from "../Register";

function renderRegister() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("Register Page (Form Validation Integration Test)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("shows validation error messages when submitted empty", async () => {
    const user = userEvent.setup();
    renderRegister();

    await user.click(screen.getByRole("button", { name: /Complete Registration/i }));

    expect(await screen.findByText(/Full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Phone number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Password is required/i)).toBeInTheDocument();
  });

  test("submits successfully when valid details are entered", async () => {
    const user = userEvent.setup();
    renderRegister();

    await user.type(screen.getByLabelText(/Full Name/i), "Aarav Verma");
    await user.type(screen.getByLabelText(/Email Address/i), "aarav@example.com");
    await user.type(screen.getByLabelText(/Phone Number/i), "9876543210");
    await user.type(screen.getByLabelText(/Password/i), "Secret123");

    await user.click(screen.getByRole("button", { name: /Complete Registration/i }));

    expect(
      await screen.findByText(/Account created successfully! Welcome, Aarav Verma!/i)
    ).toBeInTheDocument();
  });
});
