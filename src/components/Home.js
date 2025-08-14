import React, { useState, useEffect, useCallback } from "react";
import "./Home.css";

const TABLE_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function Home({ addToCart }) {
  const [meals, setMeals] = useState([]);
  const [allUniqueMeals, setAllUniqueMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTable, setSelectedTable] = useState(1);
  const [showMenuPanel, setShowMenuPanel] = useState(false);
  const [notification, setNotification] = useState(null);

  // Show notification function
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type, id: Date.now() });
    // Auto-hide after 2 seconds
    setTimeout(() => {
      setNotification(null);
    }, 2000);
  };

  // Fetch default meals
  const fetchDefaultMeals = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const defaultMealIds = ["52772", "52844", "52959", "53013", "53060", "53065"];
      const promises = defaultMealIds.map((id) =>
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      );

      const responses = await Promise.all(promises);
      const results = await Promise.all(
        responses.map((res) => res.json())
      );

      const mealsList = results
        .map((result) => (result.meals ? result.meals[0] : null))
        .filter(Boolean);
      setMeals(mealsList);
      setLoading(false);
    } catch (error) {
      setError("Failed to load popular meals.");
      setLoading(false);
    }
  }, []);

  // Fetch meals by search
  const fetchMealsBySearch = useCallback(async (search) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const data = await res.json();

      if (data.meals) {
        setMeals(data.meals);
      } else {
        setMeals([]);
      }
      setLoading(false);
    } catch (error) {
      setError("Failed to search meals.");
      setLoading(false);
    }
  }, []);

  // Fetch all unique meals for the menu panel
  const fetchAllUniqueMeals = useCallback(async () => {
    try {
      const categories = ["Beef", "Chicken", "Dessert", "Lamb", "Pasta", "Seafood"];
      const promises = categories.map((category) =>
        fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      );

      const responses = await Promise.all(promises);
      const results = await Promise.all(
        responses.map((res) => res.json())
      );

      const uniqueMealsMap = new Map();
      results.forEach((result) => {
        if (result.meals) {
          result.meals.forEach((meal) => {
            if (!uniqueMealsMap.has(meal.idMeal)) uniqueMealsMap.set(meal.idMeal, meal);
          });
        }
      });
      setAllUniqueMeals(Array.from(uniqueMealsMap.values()));
    } catch (error) {
      setAllUniqueMeals([]);
    }
  }, []);

  useEffect(() => {
    fetchDefaultMeals();
    fetchAllUniqueMeals();
  }, [fetchDefaultMeals, fetchAllUniqueMeals]);

  useEffect(() => {
    if (searchTerm.trim()) {
      fetchMealsBySearch(searchTerm);
    } else {
      fetchDefaultMeals();
    }
  }, [searchTerm, fetchMealsBySearch, fetchDefaultMeals]);

  // Price calculation helper
  const calculatePrice = (meal) => {
    return ((parseInt(meal.idMeal.slice(-3), 10) % 15) + 5).toFixed(2);
  };

  // Add to cart with backend call
  const addToCartBackend = async (item) => {
    try {
      const res = await fetch("http://localhost:5000/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1,  // Hardcoded user ID for demo; replace with your auth logic
          meal_id: item.idMeal,
          name: item.name,
          image: item.image,
          price: item.price,
          table_no: item.table,
        }),
      });

      if (!res.ok) throw new Error("Failed to add item to cart");

      const data = await res.json();
      const insertedId = data.insertId || Date.now();

      if (addToCart) {
        addToCart({ ...item, id: insertedId });
      }

      // Show fast notification instead of alert
      showNotification(`${item.name} added to cart! 🎉`, 'success');
    } catch (error) {
      showNotification(error.message, 'error');
      console.error(error);
    }
  };

  return (
    <section className="home-section" aria-label="Menu">
      {/* Fast Notification System */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          <div className="notification-content">
            <span className="notification-icon">
              {notification.type === 'success' ? '✓' : '✕'}
            </span>
            <span className="notification-message">{notification.message}</span>
          </div>
        </div>
      )}

      <div className="top-controls">
        <div className="search-wrapper">
          <input
            type="search"
            placeholder="Search for food dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search food dishes"
            className="search-input"
            autoFocus
          />
          <button
            className="menu-toggle-button"
            onClick={() => setShowMenuPanel((prev) => !prev)}
            aria-expanded={showMenuPanel}
            aria-controls="menu-panel"
            aria-label={showMenuPanel ? "Close menu panel" : "Open menu panel"}
          >
            Menu
            <span className={`arrow ${showMenuPanel ? "up" : "down"}`} />
          </button>
        </div>

        {/* Professional Table Selector */}
        <div className="table-selector-wrapper">
          <label className="table-selector-label">Select Table</label>
          <div className="table-selector">
            {TABLE_NUMBERS.map((num) => (
              <button
                key={num}
                className={`table-option ${selectedTable === num ? 'active' : ''}`}
                onClick={() => setSelectedTable(num)}
                aria-label={`Select table ${num}`}
                aria-pressed={selectedTable === num}
              >
                <span className="table-number">{num}</span>
                <span className="table-icon">🍽️</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading && <p className="status-msg">Loading meals...</p>}
      {error && <p className="status-msg error">{error}</p>}

      <div className="menu-grid" aria-live="polite">
        {!loading && !error && meals.length === 0 && (
          <p className="status-msg">No meals found.</p>
        )}

        {meals.map((meal) => (
          <article
            key={meal.idMeal}
            className="menu-item"
            tabIndex={0}
            aria-label={`${meal.strMeal}, category ${meal.strCategory || "N/A"}`}
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              loading="lazy"
              className="menu-image"
            />
            <div className="menu-info">
              <h3>{meal.strMeal}</h3>
              <p className="menu-category">{meal.strCategory || "Various"}</p>
              <p className="menu-price">${calculatePrice(meal)}</p>
              <button
                className="add-button"
                onClick={() =>
                  addToCartBackend({
                    idMeal: meal.idMeal,
                    name: meal.strMeal,
                    image: meal.strMealThumb,
                    price: parseFloat(calculatePrice(meal)),
                    table: selectedTable,
                  })
                }
                aria-label={`Add ${meal.strMeal} to cart for table ${selectedTable}`}
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>

      {showMenuPanel && (
        <aside
          id="menu-panel"
          className="menu-panel"
          aria-label="Full menu list"
          tabIndex={-1}
        >
          <h2>Full Menu</h2>
          <div className="menu-list">
            {allUniqueMeals.length === 0 && (
              <p className="status-msg">No menu items available.</p>
            )}
            {allUniqueMeals.map((meal) => (
              <div key={meal.idMeal} className="menu-list-item">
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="menu-list-image"
                />
                <div className="menu-list-info">
                  <h4>{meal.strMeal}</h4>
                  <button
                    className="add-button small"
                    onClick={() =>
                      addToCartBackend({
                        idMeal: meal.idMeal,
                        name: meal.strMeal,
                        image: meal.strMealThumb,
                        price: parseFloat(calculatePrice(meal)),
                        table: selectedTable,
                      })
                    }
                    aria-label={`Add ${meal.strMeal} to cart for table ${selectedTable}`}
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}
    </section>
  );
}

export default Home;
