import { loadStripe } from '@stripe/stripe-js';

// Stripe publishable key - PRODUCTION MODE
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_live_51Qeug5RvtVngItX2ciaF7PD4w0puvyUCK8N2kBal763nTTyXO23LAG1dvoiCw2oojHHoElRB4ttCDpLQcZFpwOTF008Oi0bXYB';

// Backend base URL (configurable via env)
const backendBaseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

// Initialize Stripe
export const stripePromise = loadStripe(stripePublishableKey);

// Stripe configuration
export const stripeConfig = {
  // Appearance configuration
  appearance: {
    theme: 'stripe',
    variables: {
      colorPrimary: '#3b82f6',
      colorBackground: '#ffffff',
      colorText: '#1f2937',
      colorDanger: '#ef4444',
      fontFamily: 'Inter, system-ui, sans-serif',
      spacingUnit: '4px',
      borderRadius: '8px',
    },
    rules: {
      '.Input': {
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        padding: '12px',
        fontSize: '16px',
      },
      '.Input:focus': {
        border: '2px solid #3b82f6',
        boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
      },
      '.Label': {
        fontSize: '14px',
        fontWeight: '500',
        color: '#374151',
        marginBottom: '4px',
      },
    },
  },
};

// Import mock service for development
import { createPaymentIntent as mockCreatePaymentIntent, confirmPayment as mockConfirmPayment } from '../services/stripeService';

// Helper function to create payment intent (with timeout)
export const createPaymentIntent = async (amount, currency = 'eur') => {
  console.log('🚀 Creating payment intent:', { amount, currency, backend: `${backendBaseUrl}/api/create-payment-intent` });
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout to avoid hanging UI
  try {
    const response = await fetch(`${backendBaseUrl}/api/create-payment-intent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, currency }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    console.log('📡 Response received:', { status: response.status, ok: response.ok });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Backend error response:', errorData);
      throw new Error(`Backend error: ${response.status} - ${errorData.error || 'Unknown error'}`);
    }
    const data = await response.json();
    console.log('✅ Payment intent created successfully:', data);
    return data.clientSecret;
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error('⏱️ Backend request timed out');
      throw new Error("Délai d'attente dépassé pour le serveur de paiement. Vérifiez que le backend est démarré et accessible.");
    }
    console.error('❌ Failed to create payment intent:', error);
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

// Helper function to confirm payment
export const confirmPayment = async (stripe, elements, clientSecret) => {
  const { error, paymentIntent } = await stripe.confirmPayment({
    elements,
    clientSecret,
    confirmParams: {
      return_url: window.location.href,
    },
    redirect: 'if_required'
  });
  if (error) throw error;
  return paymentIntent;
};
