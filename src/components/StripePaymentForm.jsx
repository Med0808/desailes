import { useState, useEffect } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import { createPaymentIntent, confirmPayment } from '../config/stripe';

// PaymentElement options
const PAYMENT_ELEMENT_OPTIONS = {
  layout: 'tabs',
  paymentMethodOrder: ['card'],
};

const StripePaymentForm = ({ 
  amount, 
  onPaymentSuccess, 
  onPaymentError, 
  isProcessing, 
  setIsProcessing,
  onClientSecretChange,
  disabled = false 
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;

  // Create payment intent when component mounts (only if not already provided)
  useEffect(() => {
    console.log('StripePaymentForm useEffect triggered:', { amount, clientSecret, hasCallback: !!onClientSecretChange });
    
    if (amount > 0 && !clientSecret) {
      console.log('Creating payment intent with amount:', amount);
      
      createPaymentIntent(amount)
        .then((secret) => {
          console.log('Payment intent created successfully:', secret);
          setClientSecret(secret);
          if (onClientSecretChange) {
            onClientSecretChange(secret);
          }
        })
        .catch((error) => {
          console.error('Error creating payment intent:', error);
          setPaymentError('Failed to initialize payment. Please try again.');
        });
    }
  }, [amount, onClientSecretChange, clientSecret]);

  const retryPayment = () => {
    if (retryCount < maxRetries) {
      setRetryCount(prev => prev + 1);
      setPaymentError(null);
      createPaymentIntent(amount)
        .then((secret) => {
          setClientSecret(secret);
          if (onClientSecretChange) {
            onClientSecretChange(secret);
          }
          console.log('Payment intent retry created:', secret);
        })
        .catch((error) => {
          console.error('Error retrying payment intent:', error);
          setPaymentError('Failed to initialize payment. Please try again.');
        });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      setPaymentError('Payment system not ready. Please try again.');
      return;
    }

    setIsLoading(true);
    setPaymentError(null);

    try {
      const paymentIntent = await confirmPayment(stripe, elements, clientSecret);
      
      if (paymentIntent.status === 'succeeded') {
        onPaymentSuccess(paymentIntent);
      } else if (paymentIntent.status === 'requires_action') {
        setPaymentError('Payment requires additional authentication. Please complete the verification.');
      } else if (paymentIntent.status === 'requires_payment_method') {
        setPaymentError('Payment failed. Please try a different payment method.');
      } else {
        throw new Error(`Payment was not successful. Status: ${paymentIntent.status}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      
      // Handle specific error types
      let errorMessage = 'An error occurred during payment';
      
      if (error.type === 'card_error') {
        errorMessage = error.message || 'Your card was declined. Please try a different card.';
      } else if (error.type === 'validation_error') {
        errorMessage = 'Please check your card details and try again.';
      } else if (error.type === 'api_error') {
        errorMessage = 'A temporary error occurred. Please try again.';
      } else if (error.type === 'authentication_error') {
        errorMessage = 'Authentication failed. Please try again.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setPaymentError(errorMessage);
      onPaymentError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCardChange = (event) => {
    if (event.error) {
      setPaymentError(event.error.message);
    } else {
      setPaymentError(null);
    }
  };

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Initializing payment...</span>
      </div>
    );
  }

  // Error boundary fallback
  if (paymentError && !clientSecret) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
          <h3 className="text-lg font-medium text-red-800">Erreur d'initialisation</h3>
        </div>
        <p className="text-red-700 mb-4">{paymentError}</p>
        <button
          onClick={retryPayment}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  try {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg border border-gray-200 p-6"
      >
      <div className="flex items-center mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg mr-3">
          <CreditCard className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Payment Information</h3>
          <p className="text-sm text-gray-600">Secure payment powered by Stripe</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Details
          </label>
          <div className="relative">
            <PaymentElement
              options={PAYMENT_ELEMENT_OPTIONS}
              onChange={handleCardChange}
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="absolute top-3 right-3">
              <Lock className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {paymentError && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 bg-red-50 border border-red-200 rounded-lg"
          >
            <div className="flex items-center mb-2">
              <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
              <span className="text-sm text-red-700">{paymentError}</span>
            </div>
            {retryCount < maxRetries && (
              <button
                type="button"
                onClick={retryPayment}
                className="text-xs text-red-600 hover:text-red-800 underline"
              >
                Try again ({maxRetries - retryCount} attempts left)
              </button>
            )}
          </motion.div>
        )}

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Total Amount</span>
            <span className="text-lg font-bold text-gray-900">
              {amount.toFixed(2)}€
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Your payment information is encrypted and secure
          </p>
        </div>

        <button
          type="submit"
          disabled={!stripe || isLoading || disabled || isProcessing}
          className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing Payment...
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4 mr-2" />
              Pay {amount.toFixed(2)}€
            </>
          )}
        </button>
      </form>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          🔒 Secured by Stripe • Your card details are never stored
        </p>
      </div>
    </motion.div>
    );
  } catch (error) {
    console.error('Error rendering StripePaymentForm:', error);
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
          <h3 className="text-lg font-medium text-red-800">Erreur de rendu</h3>
        </div>
        <p className="text-red-700 mb-4">Une erreur s'est produite lors de l'affichage du formulaire de paiement.</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Recharger la page
        </button>
      </div>
    );
  }
};

export default StripePaymentForm;
