// Mock Stripe service for development
// In production, this should call your actual backend API

export const createPaymentIntent = async (amount, currency = 'eur') => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock response - in production, this would be a real API call
    // Format: pi_[random]_secret_[random] to match Stripe format
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substr(2, 14);
    const randomSecret = Math.random().toString(36).substr(2, 14);
    const mockClientSecret = `pi_${randomId}_secret_${randomSecret}`;
    
    console.log(`Creating payment intent for ${amount}${currency.toUpperCase()}`);
    console.log(`Mock client secret: ${mockClientSecret}`);
    
    return mockClientSecret;
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw new Error('Failed to create payment intent');
  }
};

export const confirmPayment = async (stripe, elements, clientSecret) => {
  try {
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock successful payment
    const mockPaymentIntent = {
      id: `pi_mock_${Date.now()}`,
      status: 'succeeded',
      amount: 2000, // Amount in cents
      currency: 'eur',
      client_secret: clientSecret,
      payment_method: {
        id: 'pm_mock_card',
        type: 'card',
        card: {
          brand: 'visa',
          last4: '4242',
          exp_month: 12,
          exp_year: 2025
        }
      }
    };
    
    console.log('Payment confirmed:', mockPaymentIntent);
    
    return mockPaymentIntent;
  } catch (error) {
    console.error('Error confirming payment:', error);
    throw error;
  }
};

// Helper function to format amount for display
export const formatAmount = (amount, currency = 'eur') => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency.toUpperCase()
  }).format(amount);
};

// Helper function to validate card details (basic validation)
export const validateCardDetails = (cardData) => {
  const errors = {};
  
  if (!cardData.cardNumber || cardData.cardNumber.length < 13) {
    errors.cardNumber = 'Card number is required and must be at least 13 digits';
  }
  
  if (!cardData.expiryDate || !/^\d{2}\/\d{2}$/.test(cardData.expiryDate)) {
    errors.expiryDate = 'Expiry date must be in MM/YY format';
  }
  
  if (!cardData.cvv || cardData.cvv.length < 3) {
    errors.cvv = 'CVV is required and must be at least 3 digits';
  }
  
  if (!cardData.cardName || cardData.cardName.trim().length < 2) {
    errors.cardName = 'Cardholder name is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
