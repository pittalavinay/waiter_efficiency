// src/App.test.js
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  // Mock the meal API
  global.fetch = jest.fn((url) => {
    if (url.includes('search.php') || url.includes('lookup.php')) {
      return Promise.resolve({
        json: () =>
          Promise.resolve({
            meals: [
              { idMeal: "1", strMeal: "Margherita Pizza", strMealThumb: "pizza.jpg" }
            ]
          })
      });
    }
    // Mock the backend cart API
    if (url.includes('localhost:5000/cart/add')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ insertId: 123 })
      });
    }
    return Promise.reject(new Error('Not found'));
  });
});

afterEach(() => {
  jest.resetAllMocks();
});

describe("App Component", () => {
  test("renders menu items and adds them to cart", async () => {
    render(<App />);

    // Wait for mocked fetch data to render
    await waitFor(() =>
      expect(screen.getAllByText(/Margherita Pizza/i).length).toBeGreaterThan(0)
    );
    
    // Click "Add to Cart" button using aria-label
    const addButtons = screen.getAllByRole("button", { name: /Add Margherita Pizza to cart for table 1/i });
    fireEvent.click(addButtons[0]);

    // Wait for the cart to update
    await waitFor(() => {
      expect(screen.getByLabelText(/Cart with 1 item/i)).toBeInTheDocument();
    });
  });
});
