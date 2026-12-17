const express = require("express");

const { validateOrder } = require("./validators/orderValidator");
const { calculateOrderTotal } = require('../utils/orderCalculator');
const { saveOrder, getAllOrders, getOrderByNumber} = require("./models/orderRepository");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
   return res.status(200).json({
       message: "Order Processing API is running"
    });
});

app.post("/api/orders", async (req, res) => {
    const order = req.body;
    const validationResult = validateOrder(order);
    if (!validationResult.valid) {
        return res.status(400).json({
            message: "Invalid order data",
            error: validationResult.error
        });
    }

    try {
        const orderTotal = calculateOrderTotal(order.items);
         const savedOrder = await saveOrder(order, orderTotal);
        return res.status(201).json({
        message: "Order received successfully and order total calculated successfully",
        orderId: savedOrder.orderId,
        orderNumber: savedOrder.orderNumber,
        orderTotal: savedOrder.total
    });

    } catch (error) {
        console.error("Order processing error:", error);
        if (error.code === "23505") {
            return res.status(409).json({
            message: "Order with this order number already exists"
            });
        }
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

app.get("/api/orders", async (req, res) => {
try {
    const orders = await getAllOrders()
    return res.status(200).json({
        orders: orders,
        message: "Orders retrieved successfully"
    })
} catch (error) {
    console.error("Error retrieving orders:", error);
    return res.status(500).json({
        message: "Internal server error"
    });
}
});

app.get("/api/orders/:orderNumber", async (req, res) => {
try {    
     const orderNumber = req.params.orderNumber
     const order = await getOrderByNumber(orderNumber)
     if (!order) {
     return res.status(404).json({
       message: "Order not found"
    });
}
return res.status(200).json({
    order: order,
    message: "Order retrieved successfully"
});
} catch(error) {
    console.error("Error retrieving order:", error);
    return res.status(500).json({
        message: "Internal server error"
});
}
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});






