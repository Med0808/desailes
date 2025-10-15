import { useState, useEffect } from 'react';
import { useStripe, useElements, PaymentElement, Elements } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import { stripePromise, stripeConfig } from '../config/stripe';

const TestPaymentForm = ({ amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  console.log('TestPaymentForm rendered:', { 
    amount, 
    stripe: !!stripe, 
    elements: !!elements,
    stripeReady: stripe?.isReady,
    elementsReady: elements?.isReady
  });

  if (!stripe || !elements) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Chargement de Stripe...</span>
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
          <h3 className="text-lg font-semibold text-gray-900">Test Payment</h3>
          <p className="text-sm text-gray-600">Testing Stripe Elements</p>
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
          onClick={() => console.log('Test button clicked')}
          className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
        >
          <CreditCard className="h-4 w-4 mr-2" />
          Test Payment {amount.toFixed(2)}€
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

const TestStripePayment = ({ amount }) => {
  return (
    <Elements stripe={stripePromise} options={stripeConfig}>
      <TestPaymentForm amount={amount} />
    </Elements>
  );
};

export default TestStripePayment;
