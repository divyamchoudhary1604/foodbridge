import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../../redux/store";
import { ToastProvider } from "../../context/ToastContext";
import { FoodProvider } from "../../context/FoodContext";
import FoodList from "../FoodList";

function renderFoodList() {
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ToastProvider>
          <FoodProvider>
            <FoodList />
          </FoodProvider>
        </ToastProvider>
      </MemoryRouter>
    </Provider>
  );
}

describe("FoodList Page (Search, Filter, and Infinite Scroll Integration Test)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("filters donations by search term (debounced)", async () => {
    const user = userEvent.setup();
    renderFoodList();

    const searchInput = screen.getByPlaceholderText(/Search/i);
    await user.type(searchInput, "Vegetable Rice");

    await waitFor(() => {
      expect(screen.getByText("Vegetable Rice")).toBeInTheDocument();
      expect(screen.queryByText("Bread Packets")).not.toBeInTheDocument();
    });
  });

  test("switches between Pagination and Infinite Scroll view modes", async () => {
    const user = userEvent.setup();
    renderFoodList();

    const infiniteBtn = screen.getByRole("button", { name: /Infinite Scroll/i });
    await user.click(infiniteBtn);

    const loadMoreBtn = screen.getByRole("button", { name: /Load More Donations/i });
    expect(loadMoreBtn).toBeInTheDocument();

    await user.click(loadMoreBtn);
    expect(screen.getByText(/All 8 matching donations loaded/i)).toBeInTheDocument();
  });
});
