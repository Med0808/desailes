import { useState, useEffect } from 'react';
import { useStripe, useElements, PaymentElement, Elements } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createPaymentIntent, confirmPayment, stripePromise, stripeConfig } from '../config/stripe';

const PaymentForm = ({ 
  amount, 
  onPaymentSuccess, 
  onPaymentError, 
  isProcessing, 
  setIsProcessing,
  clientSecret,
  disabled = false 
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [paymentError, setPaymentError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  console.log('PaymentForm rendered:', { 
    amount, 
    clientSecret, 
    stripe: !!stripe, 
    elements: !!elements,
    stripeReady: stripe?.isReady,
    elementsReady: elements?.isReady
  });

  const handleSubmit = async () => {
    if (!stripe || !elements || !clientSecret) {
      console.log('Stripe not ready:', { stripe: !!stripe, elements: !!elements, clientSecret: !!clientSecret });
      return;
    }

    setIsLoading(true);
    setPaymentError(null);

    try {
      // Ensure PaymentElement is validated/submitted before confirmPayment (required by Stripe)
      const { error: submitError } = await elements.submit();
      if (submitError) {
        console.error('elements.submit error:', submitError);
        setPaymentError(submitError.message || 'Please check your payment details and try again.');
        setIsLoading(false);
        return;
      }

      console.log('Confirming payment...');
      const paymentIntent = await confirmPayment(stripe, elements, clientSecret);
      
      console.log('Payment result:', paymentIntent);
      
      if (paymentIntent.status === 'succeeded') {
        onPaymentSuccess(paymentIntent);
      } else {
        throw new Error(`Payment was not successful. Status: ${paymentIntent.status}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentError(error.message || 'An error occurred during payment');
      onPaymentError(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Initialisation du paiement...</span>
      </div>
    );
  }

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

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Details
          </label>
          <div className="relative">
            <PaymentElement
              options={{
                layout: 'tabs',
                paymentMethodOrder: ['card'],
              }}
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
            className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg"
          >
            <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
            <span className="text-sm text-red-700">{paymentError}</span>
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
          onClick={handleSubmit}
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
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          🔒 Secured by Stripe • Your card details are never stored
        </p>
      </div>
    </motion.div>
  );
};

const PaymentStep = (props) => {
  const [clientSecret, setClientSecret] = useState(null);
  const [elementsOptions, setElementsOptions] = useState(stripeConfig);
  const [initError, setInitError] = useState(null);
  const numericAmount = Number(props.amount);
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();

  // Create payment intent when component mounts
  useEffect(() => {
    if (Number(props.amount) > 0 && currentUser) {
      console.log('PaymentStep creating payment intent for amount:', props.amount);
      setInitError(null);
      createPaymentIntent(props.amount)
        .then((secret) => {
          console.log('PaymentStep payment intent created:', secret);
          setClientSecret(secret);
          setElementsOptions({
            ...stripeConfig,
            clientSecret: secret,
          });
        })
        .catch((error) => {
          console.error('PaymentStep error creating payment intent:', error);
          setInitError(error.message || 'Erreur lors de l\'initialisation du paiement. Vérifiez que le serveur backend est démarré.');
        });
    }
  }, [props.amount, currentUser]);

  // Require login before payment
  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-blue-50 border border-blue-200 rounded-lg text-center">
        <Lock className="h-10 w-10 text-blue-600 mb-3" />
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Connexion requise</h3>
        <p className="text-blue-800 mb-4">Vous devez être connecté pour procéder au paiement.</p>
        <button
          onClick={() => navigate('/login', { state: { from: location } })}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Se connecter
        </button>
      </div>
    );
  }

  // Show explicit message if amount is invalid (prevents infinite spinner)
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-yellow-50 border border-yellow-200 rounded-lg">
        <AlertCircle className="h-12 w-12 text-yellow-600 mb-4" />
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Montant invalide</h3>
        <p className="text-yellow-700 text-center">
          Le montant du paiement est manquant ou égal à 0. Veuillez vérifier votre panier ou le montant saisi.
        </p>
      </div>
    );
  }

  if (initError) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-red-50 border border-red-200 rounded-lg">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold text-red-800 mb-2">Erreur d'initialisation</h3>
        <p className="text-red-600 text-center mb-4">{initError}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Initialisation du paiement...</span>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={elementsOptions}>
      <PaymentForm {...props} clientSecret={clientSecret} />
    </Elements>
  );
};

export default PaymentStep;
