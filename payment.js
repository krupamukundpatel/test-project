// Payment Service
function processPayment(amount, cardNumber) {
  console.log('Processing payment of ' + amount);
  // TODO: validate card number
  // TODO: connect to payment gateway
  return { success: true, amount: amount };
}

function refundPayment(transactionId) {
  // TODO: implement refund logic
  console.log('Refund requested for ' + transactionId);
}

module.exports = { processPayment, refundPayment };
