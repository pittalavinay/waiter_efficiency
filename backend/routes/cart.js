const express = require("express");
const router = express.Router();
const pool = require("../db"); // Your MySQL connection pool

// Add item to cart
router.post("/add", async (req, res) => {
  try {
    const { user_id, meal_id, name, image, price, table_no } = req.body;

    if (!(user_id && meal_id && name && image && price && table_no)) {
      return res.status(400).json({ message: "Missing item data" });
    }

    const [result] = await pool.query(
      "INSERT INTO cart_items (user_id, meal_id, name, image, price, table_no) VALUES (?, ?, ?, ?, ?, ?)",
      [user_id, meal_id, name, image, price, table_no]
    );

    res.status(201).json({ message: "Item added to cart", insertId: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add item to cart" });
  }
});

// Remove item from cart by cart_item id
router.delete("/remove/:idMeal/:table", async (req, res) => {
  try {
    const { idMeal, table } = req.params;

    // Delete only one matching row (one quantity)
    const [result] = await pool.query(
      "DELETE FROM cart_items WHERE meal_id = ? AND table_no = ? LIMIT 1",
      [idMeal, table]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to remove item from cart" });
  }
});

// Get all cart items for a user (pass user_id as query param)
router.get("/", async (req, res) => {
  try {
    const userId = req.query.user_id;
    if (!userId) {
      return res.status(400).json({ message: "Missing user_id" });
    }

    const [cartItems] = await pool.query(
      "SELECT * FROM cart_items WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );

    res.json(cartItems);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch cart items" });
  }
});

module.exports = router;
