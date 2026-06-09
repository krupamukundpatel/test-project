// Payment Service
function processPayment(amount, cardNumber) {
  if (!amount || amount <= 0) {
    throw new Error('Invalid amount');
  }
  if (!cardNumber || cardNumber.length !== 16) {
    throw new Error('Invalid card number');
  }
  console.log('Processing payment of ' + amount);
  return { success: true, amount: amount };
}

function refundPayment(transactionId) {
  if (!transactionId) {
    throw new Error('Transaction ID required');
  }
  console.log('Refund processed for ' + transactionId);
  return { success: true, transactionId };
}

module.exports = { processPayment, refundPayment };
