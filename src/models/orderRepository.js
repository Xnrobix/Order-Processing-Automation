const pool = require("../config/db");

async function saveOrder(order, orderTotal) {
const client = await pool.connect();
try {
     await client.query("BEGIN");

 const orderResult = await client.query(
       `INSERT INTO orders (order_number, customer_name, customer_email, total)
        VALUES ($1, $2, $3, $4) 
        RETURNING id`,
        [order.order_id, order.customer.name, order.customer.email, orderTotal]
    );

    const orderId = orderResult.rows[0].id;

    for (const item of order.items) {
        await client.query(
            `INSERT INTO order_items (order_id, product, quantity, price)
             VALUES ($1, $2, $3, $4)`,
            [orderId, item.product, item.quantity, item.price]
        );
    }
    await client.query("COMMIT");
return {
    orderId: orderId,
    orderNumber: order.order_id,
    total: orderTotal
}
   } catch (error) {
    try {
        await client.query("ROLLBACK");
    } catch (rollbackError) {
        console.error("Rollback error:", rollbackError);
    }
    throw error;
}
}

async function getAllOrders() {

const result = await pool.query(`
SELECT
    orders.order_number,
    orders.customer_name,
	orders.id,
	orders.customer_email,
	orders.created_at,
    json_agg(
        json_build_object(
            'product', order_items.product,
            'quantity', order_items.quantity,
            'price', order_items.price
        )
    ) AS items
FROM orders
JOIN order_items
ON orders.id = order_items.order_id
GROUP BY orders.id
ORDER BY orders.id;
`);
   return result.rows
}

async function getOrderByNumber(orderNumber) {
const result = await pool.query(`
SELECT
     orders.order_number,
    orders.customer_name,
	orders.id,
	orders.customer_email,
	orders.created_at,
    json_agg(
        json_build_object(
            'product', order_items.product,
            'quantity', order_items.quantity,
            'price', order_items.price
        )
    ) AS items
FROM orders
JOIN order_items
ON orders.id = order_items.order_id
WHERE orders.order_number = $1
GROUP BY orders.id
`, [orderNumber]);
     return result.rows[0] || null
}

module.exports = { saveOrder, getAllOrders, getOrderByNumber};

