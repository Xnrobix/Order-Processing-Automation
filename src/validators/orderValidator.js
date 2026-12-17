function validateOrder(order) {

 if (typeof order !== 'object' || Array.isArray(order) || order === null) { 
    return {
        valid: false,
        error: "Order must be an object"
    };
 }
 if (typeof order.order_id !== 'string' || order.order_id.trim() === "") {
    return {
        valid: false,
        error: "Order ID is required"
    };
}
if (!order.customer || typeof order.customer !== 'object' || Array.isArray(order.customer)) {
    return {
        valid: false,
        error: "Customer must be an object"
    };
}
if (typeof order.customer.name !== 'string' || order.customer.name.trim() === "") {
    return {
        valid: false,
        error: "Customer name is required"
    };
}
if (typeof order.customer.email !== 'string' || order.customer.email.trim() === "") {
    return {
        valid: false,
        error: "Customer email is required"
    };
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(order.customer.email)) {
    return {
        valid: false,
        error: "Invalid email format"
    };
}

if (!order.items || !Array.isArray(order.items)) {
    return {
        valid: false,
        error: "Items must be an array"
    };
}

if (order.items.length <= 0) { 
    return {
        valid: false,
        error: "Order items are required"
    };
}

for (const item of order.items) {
if (typeof item !== 'object' || Array.isArray(item) || item === null) {
        return {
            valid: false,
            error: "Each item must be an object"
        };
    }
if (typeof item.product !== 'string' || item.product.trim() === "") {
        return {
            valid: false,
            error: "Product name is required"
        };
    }
if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
    return {
        valid: false,
        error: "Quantity must be a positive integer"
    };
}
if (!Number.isFinite(item.price) || item.price <= 0) {
    return {
        valid: false,
        error: "Price must be a positive number"
    };
}
}
return {
    valid: true,
    message: "Order is valid"
};
}

module.exports = { validateOrder };


 