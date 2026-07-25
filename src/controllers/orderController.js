const { client } = require("../config/db");
 
const createOrder = async (req, res) => {
  try {
    const { customer_name, product_name, status } = req.body;

    const result = await client.query(
      `INSERT INTO orders
            (customer_name, product_name, status)
            VALUES ($1, $2, $3)
            RETURNING *`,
      [customer_name, product_name, status],
    );

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const result = await client.query(
      `SELECT *
             FROM orders
             ORDER BY id ASC`,
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const { customer_name, product_name, status } = req.body;

    const result = await client.query(
      `UPDATE orders
             SET
                customer_name = COALESCE($1, customer_name),
                product_name = COALESCE($2, product_name),
                status = COALESCE($3, status),
                updated_at = NOW()
             WHERE id = $4
             RETURNING *`,

      [customer_name ?? null, product_name ?? null, status ?? null, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,

        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,

      message: "Order updated successfully",

      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await client.query(
      `DELETE FROM orders
             WHERE id=$1
             RETURNING *`,

      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,

        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,

      message: "Order deleted successfully",

      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder,
};
