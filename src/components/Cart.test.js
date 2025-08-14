// src/components/Cart.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import Cart from "./Cart";
import { MemoryRouter } from "react-router-dom";

describe("Cart Component", () => {
  const cartItems = [
    { id: 1, name: "Margherita Pizza", price: 12.5, quantity: 1, image: "pizza.jpg" },
    { id: 2, name: "Veggie Burger", price: 12.5, quantity: 1, image: "burger.jpg" },
  ];
  const mockRemove = jest.fn();

  beforeEach(() => {
    mockRemove.mockClear();
    render(
      <MemoryRouter>
        <Cart cart={cartItems} removeFromCart={mockRemove} />
      </MemoryRouter>
    );
  });

  test("renders cart items and total price", () => {
    expect(screen.getByText(/Margherita Pizza/i)).toBeInTheDocument();
    expect(screen.getByText(/Veggie Burger/i)).toBeInTheDocument();
    expect(screen.getByText(/Total:/i)).toBeInTheDocument();
    expect(screen.getByText(/\$25\.00/i)).toBeInTheDocument();
  });

  test("calls removeFromCart when remove button clicked", () => {
    const removeButtons = screen.getAllByRole("button", { name: /remove/i });
    fireEvent.click(removeButtons[0]);
    expect(mockRemove).toHaveBeenCalledWith(cartItems[0]);
  });
});
