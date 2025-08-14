import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "./Navbar";
import { unstable_HistoryRouter as HistoryRouter } from "react-router-dom";
import { createMemoryHistory } from "history";

describe("Navbar Component", () => {
  const cartCount = 3;

  let history;

  beforeEach(() => {
    history = createMemoryHistory();
    render(
      <HistoryRouter history={history}>
        <Navbar cartCount={cartCount} />
      </HistoryRouter>
    );
    // screen.debug(); // Remove or comment out debug for cleaner test output
  });

  test("renders Navbar with correct cart count", () => {
    // Try both label and text queries here:
    expect(screen.getByLabelText(new RegExp(`Cart with ${cartCount} items`, "i"))).toBeInTheDocument();
    expect(
      screen.getByText((content, element) => {
        const hasCartText = /Cart/i.test(content);
        const hasCount = element.querySelector('.cart-count')?.textContent === String(cartCount);
        return hasCartText && hasCount;
      })
    ).toBeInTheDocument();
  });

  test("navigates to home page when Menu link is clicked", () => {
    // Adjust text if your link is actually called 'Menu' or 'Home'
    // Adjust the link name to match exactly what's rendered in Navbar, e.g., "Home"
    const homeLink = screen.getByRole("link", { name: /Home/i });
    fireEvent.click(homeLink);
    expect(history.location.pathname).toBe("/");
  });});