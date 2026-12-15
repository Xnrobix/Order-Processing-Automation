const express = require("express");

const { validateOrder } = require("./validators/orderValidator");

const { calculateOrderTotal } = require('../Utils/orderCalculator');

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Order Processing API is running"
    });
});

app.post("/api/orders", (req, res) => {
    const order = req.body;
    const validationResult = validateOrder(order);
    if (!validationResult.valid) {
        return res.status(400).json({
            message: "Invalid order data",
            error: validationResult.error
        });
    }
    const orderTotal = calculateOrderTotal(order.items);

    res.status(201).json({
        message: "Order received successfully and order total calculated successfully",
        receivedOrder: order,
        orderTotal: orderTotal
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});




