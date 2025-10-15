import { useState, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { stripePromise, stripeConfig } from '../config/stripe';

const StripeElementsWrapper = ({ children, clientSecret }) => {
  const [elementsOptions, setElementsOptions] = useState(stripeConfig);

  useEffect(() => {
    if (clientSecret) {
      setElementsOptions({
        ...stripeConfig,
        clientSecret: clientSecret,
      });
    }
  }, [clientSecret]);

  // Don't render Elements if no clientSecret
  if (!clientSecret) {
    return null;
  }

  return (
    <Elements stripe={stripePromise} options={elementsOptions}>
      {children}
    </Elements>
  );
};

export default StripeElementsWrapper;
