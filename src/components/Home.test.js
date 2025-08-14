import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "./Home";
import { MemoryRouter } from "react-router-dom";

// Mock fetch globally
global.fetch = jest.fn();

describe("Home Component", () => {
  const mockAddToCart = jest.fn();

  beforeEach(() => {
    mockAddToCart.mockClear();
    // Mock successful API response for multiple meal IDs
    global.fetch.mockImplementation((url) => {
      if (url.includes('lookup.php')) {
        // Mock the default meals API calls
        return Promise.resolve({
          json: async () => ({
            meals: [
              { 
                idMeal: "52772", 
                strMeal: "Margherita Pizza", 
                strMealThumb: "pizza.jpg",
                strCategory: "Italian"
              }
            ]
          })
        });
      }
      if (url.includes('filter.php')) {
        // Mock the categories API calls
        return Promise.resolve({
          json: async () => ({
            meals: [
              {
                idMeal: "52844",
                strMeal: "Chicken Curry",
                strMealThumb: "curry.jpg",
                strCategory: "Indian"
              }
            ]
          })
        });
      }
      return Promise.reject(new Error('Not found'));
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test("renders search input and table selector", () => {
    render(
      <MemoryRouter>
        <Home addToCart={mockAddToCart} />
      </MemoryRouter>
    );

    expect(screen.getByPlaceholderText(/Search for food dishes/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Select table number/i)).toBeInTheDocument();
  });

  test("renders menu toggle button", () => {
    render(
      <MemoryRouter>
        <Home addToCart={mockAddToCart} />
      </MemoryRouter>
    );

    expect(screen.getByRole("button", { name: /Open menu panel/i })).toBeInTheDocument();
  });

  test("loads and displays default meals", async () => {
    render(
      <MemoryRouter>
        <Home addToCart={mockAddToCart} />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText(/Margherita Pizza/i).length).toBeGreaterThan(0);
    });
  });
});
