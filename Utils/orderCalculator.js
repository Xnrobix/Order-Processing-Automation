function calculateOrderTotal(items) {

   const orderTotal = items.reduce((total, item) => {
        const itemTotal = item.price * item.quantity;
        return total + itemTotal;
    } , 0);
   return orderTotal;
}

module.exports = {
    calculateOrderTotal
};
const testItems = [
    { product: "Laptop", quantity: 1, price: 799.99 },
    { product: "Mouse", quantity: 2, price: 29.99 }
];

console.log(calculateOrderTotal(testItems));
