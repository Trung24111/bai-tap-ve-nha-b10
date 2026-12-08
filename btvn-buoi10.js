const order = {
  customer: { name: 'Mai', city: 'Đà Nẵng' },
  items: [
    { name: 'Sổ', price: 30000, quantity: 2 },
    { name: 'Bút', price: 10000, quantity: 3 },
  ],
  discount: 0.1,
};

const calculateSubtotal = (items) => {
    let total = 0;

    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity;
    }

    return total;
};

function calculateDiscount(subtotal, discountRate){
    return subtotal * discountRate;
}

function calculateFinalTotal(subtotal, discountAmount){
    return subtotal - discountAmount;
}

function createInvoice(orderData) {
  const { customer: { name }, items, discount } = orderData;

  const subtotal = calculateSubtotal(items);    
  const discountAmount = calculateDiscount(subtotal, discount);
  const finalTotal = calculateFinalTotal(subtotal, discountAmount);

  return {
    customerName: name,
    subtotal,
    discountAmount,
    finalTotal,
  };
}

const invoice = createInvoice(order);
console.log(invoice);