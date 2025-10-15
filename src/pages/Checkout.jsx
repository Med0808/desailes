import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Shield, CheckCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectTotalPrice, selectTotalItems, selectTotalTickets, selectTicketBreakdown, selectFreeShippingEligible, selectShippingCost, checkout } from '../store/cartSlice';
import StripePaymentForm from '../components/StripePaymentForm';
import PaymentStep from '../components/PaymentStep';
// Removed temporary test component
import { createPaymentIntent } from '../config/stripe';

const Checkout = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const getTotalPrice = useSelector(selectTotalPrice);
  const getTotalItems = useSelector(selectTotalItems);
  const getTotalTickets = useSelector(selectTotalTickets);
  const ticketBreakdown = useSelector(selectTicketBreakdown);
  const isFreeShippingEligible = useSelector(selectFreeShippingEligible);
  const shippingCost = useSelector(selectShippingCost);
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [participationCodes, setParticipationCodes] = useState([]);
  const [paymentIntent, setPaymentIntent] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
    // Payment processing is now handled by StripePaymentForm
  };

  const handlePaymentSuccess = async (paymentIntent) => {
      console.log('🎉 Payment successful, starting checkout process...');
      console.log('🎉 Payment Intent:', paymentIntent);
      
      setIsProcessing(true);
    setPaymentIntent(paymentIntent);
    
      try {
        const shippingInfo = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          phone: formData.phone
        };
        
        console.log('🎉 Shipping info:', shippingInfo);
        console.log('🎉 Dispatching checkout action...');
        
      const result = await dispatch(checkout({
        ...shippingInfo,
        paymentIntentId: paymentIntent.id,
        paymentStatus: paymentIntent.status
      }));
      
        console.log('🎉 Checkout result:', result);
        const orderData = result.payload;
        console.log('🎉 Order data from payload:', orderData);
        
        setOrderId(orderData.orderNumber);
        setParticipationCodes(orderData.participationCodes || []);
        console.log('🎉 Setting current step to 4 (success page)');
        setCurrentStep(4);
      } catch (error) {
        console.error('❌ Checkout error:', error);
        console.error('❌ Error details:', error.message);
        console.error('❌ Error stack:', error.stack);
        alert('Erreur lors de la commande: ' + error.message);
      } finally {
        setIsProcessing(false);
      }
  };

  const handlePaymentError = (error) => {
    console.error('Payment error:', error);
    alert('Erreur de paiement: ' + error.message);
  };

  // Calculate total amount for payment
  const getTotalAmount = () => {
    const baseTotal = items.reduce((total, item) => total + (parseFloat(item.price.toString().replace(',', '.')) * item.quantity), 0);
    const totalWithShipping = baseTotal + shippingCost;
    const total = totalWithShipping * 1.2; // 20% TVA
    console.log('Checkout getTotalAmount:', { baseTotal, shippingCost, total, items: items.length });
    return total;
  };

  const steps = [
    { id: 1, name: 'Livraison', icon: Truck },
    { id: 2, name: 'Paiement', icon: CreditCard },
    { id: 3, name: 'Vérification', icon: Shield }
  ];


  if (items.length === 0 && currentStep !== 4) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Panier vide</h2>
          <p className="text-gray-600">Votre panier est vide. Ajoutez des articles avant de passer commande.</p>
        </div>
      </div>
    );
  }

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-lg shadow-lg p-8 max-w-2xl w-full text-center"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Commande confirmée !</h2>
          <p className="text-gray-600 mb-4">
            Merci pour votre achat. Votre paiement a été traité avec succès via Stripe.
          </p>
          {orderId && (
            <p className="text-sm text-gray-500 mb-2">
              Numéro de commande: <span className="font-bold">{orderId}</span>
            </p>
          )}
          {paymentIntent && (
            <p className="text-sm text-gray-500 mb-6">
              ID de paiement: {paymentIntent.id}
            </p>
          )}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
            <div className="flex items-center justify-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              <span className="text-sm text-green-700">
                Paiement sécurisé traité par Stripe
              </span>
            </div>
          </div>

          {/* Participation Codes Section */}
          {participationCodes && participationCodes.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center justify-center">
                <span className="text-2xl mr-2">🎫</span>
                Vos codes de participation
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Ces codes vous donnent le droit de participer au tirage au sort pour gagner une Ferrari !
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {participationCodes.map((code, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-4 border-2 border-blue-300 shadow-md hover:shadow-lg transition-shadow"
                  >
                    <p className="text-xs text-gray-500 mb-1">Code #{index + 1}</p>
                    <p className="text-lg font-mono font-bold text-blue-600">{code}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">
                💡 Ces codes sont également sauvegardés dans votre compte
              </p>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/my-account'}
              className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Voir mes codes dans mon compte
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="w-full bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            >
              Retour à l'accueil
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Commande
          </h1>
          <p className="text-lg text-gray-600">
            Finalisez votre commande en quelques étapes simples
          </p>
        </motion.div>

        {/* Contest Rules Section removed */}

        {/* Ticket Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">🎫 Vos droits de participation</h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{getTotalTickets}</div>
              <div className="text-lg text-gray-700 mb-4">droits de participation au total</div>
              <div className="text-sm text-gray-600">
                Plus vous avez de droits de participation, plus vous avez de chances de gagner !
              </div>
            </div>
          </div>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isActive || isCompleted
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    isActive ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {step.name}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      isCompleted ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <form onSubmit={handleSubmit}>
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations de livraison</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          E-mail *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Adresse *
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ville *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          État / Région *
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Code postal *
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Téléphone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations de paiement</h2>
                    {console.log('Rendering payment step:', { currentStep, clientSecret, amount: getTotalAmount() })}
                    
                    <PaymentStep
                      amount={getTotalAmount()}
                      onPaymentSuccess={handlePaymentSuccess}
                      onPaymentError={handlePaymentError}
                      isProcessing={isProcessing}
                      setIsProcessing={setIsProcessing}
                    />
                  </div>
                )}

                {currentStep === 3 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Vérifiez votre commande</h2>
                    <div className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Adresse de livraison</h3>
                        <p className="text-sm text-gray-600">
                          {formData.firstName} {formData.lastName}<br />
                          {formData.address}<br />
                          {formData.city}, {formData.state} {formData.zipCode}<br />
                          {formData.phone}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Méthode de paiement</h3>
                        <p className="text-sm text-gray-600">
                          💳 Carte se terminant par ****<br />
                          Traité en toute sécurité par Stripe<br />
                          {paymentIntent && (
                            <span className="text-green-600 font-medium">
                              ✓ Paiement autorisé
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  {currentStep > 1 && currentStep < 3 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      Retour
                    </button>
                  )}
                  {currentStep < 3 && (
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50"
                  >
                      {isProcessing ? 'Traitement...' : 'Continuer'}
                  </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-lg shadow-md p-6 sticky top-8"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Récapitulatif de commande</h2>
              
              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.picture || item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                      onError={(e) => {
                        if (item.image && e.target.src !== item.image) {
                          e.target.src = item.image;
                        } else {
                          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                        }
                      }}
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{item.name}</h4>
                      <p className="text-sm text-gray-500">Qté : {item.quantity}</p>
                      {item['frais de livraison'] && (
                        <p className="text-xs text-gray-600">
                          + {parseFloat(item['frais de livraison'].toString().replace(',', '.')).toFixed(2)}€ livraison
                        </p>
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      {(() => {
                        const basePrice = parseFloat(item.price.toString().replace(',', '.')) * item.quantity;
                        const deliveryFee = item['frais de livraison'] ? parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0;
                        return (basePrice + deliveryFee).toFixed(2);
                      })()}€
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium">{(() => {
                    const baseTotal = items.reduce((total, item) => total + (parseFloat(item.price.toString().replace(',', '.')) * item.quantity), 0);
                    return baseTotal.toFixed(2);
                  })()}€</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frais de livraison</span>
                  <span className="font-medium">
                    {isFreeShippingEligible ? (
                      <span className="text-green-600 font-semibold">Gratuit</span>
                    ) : (
                      `${shippingCost.toFixed(2)}€`
                    )}
                  </span>
                </div>
                {isFreeShippingEligible && (
                  <div className="text-xs text-green-600 text-right">
                    ✓ Livraison gratuite (2+ articles)
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">TVA</span>
                  <span className="font-medium">{(() => {
                    const baseTotal = items.reduce((total, item) => total + (parseFloat(item.price.toString().replace(',', '.')) * item.quantity), 0);
                    const totalWithShipping = baseTotal + shippingCost;
                    return (totalWithShipping * 0.2).toFixed(2); // 20% TVA
                  })()}€</span>
                </div>
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-semibold text-gray-900">
                      {(() => {
                        const baseTotal = items.reduce((total, item) => total + (parseFloat(item.price.toString().replace(',', '.')) * item.quantity), 0);
                        const totalWithShipping = baseTotal + shippingCost;
                        return (totalWithShipping * 1.2).toFixed(2); // 20% TVA
                      })()}€
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

