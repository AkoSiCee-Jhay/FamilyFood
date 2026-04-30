export const calculateSubtotal = (cart) => {
  return cart.reduce((total, item) => total + item.price * item.qty, 0);
};

export const calculateVAT = (subtotal) => {
  return subtotal * 0.12;
};

export const calculateGrandTotal = (subtotal, vat, discountEnabled) => {
  return discountEnabled ? (subtotal + vat) * 0.8 : subtotal + vat;
};

export const formatPrice = (price) => {
  return `₱${price.toFixed(2)}`;
};