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

