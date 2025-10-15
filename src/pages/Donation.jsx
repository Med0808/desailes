import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Euro, CheckCircle, Shield, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PaymentStep from '../components/PaymentStep';

const Donation = () => {
  const navigate = useNavigate();
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [step, setStep] = useState(1); // 1: Amount selection, 2: Payment, 3: Success
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState(null);
  const [donorInfo, setDonorInfo] = useState({
    email: '',
    firstName: '',
    lastName: '',
  });

  // Predefined donation amounts
  const suggestedAmounts = [10, 20, 50, 100, 200, 500];

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setCustomAmount(value);
      setDonationAmount(parseFloat(value) || 0);
    }
  };

  const handleDonorInfoChange = (e) => {
    setDonorInfo({
      ...donorInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleContinueToPayment = () => {
    const amount = customAmount ? parseFloat(customAmount) : donationAmount;
    
    if (!amount || amount < 1) {
      alert('Veuillez entrer un montant minimum de 1€');
      return;
    }

    if (!donorInfo.email || !donorInfo.firstName || !donorInfo.lastName) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setStep(2);
  };

  const handlePaymentSuccess = (paymentIntentResult) => {
    console.log('Donation payment successful:', paymentIntentResult);
    setPaymentIntent(paymentIntentResult);
    setStep(3);
    
    // Here you could save the donation to your database
    // saveDonation({ amount: donationAmount, donorInfo, paymentIntentId: paymentIntentResult.id });
  };

  const handlePaymentError = (error) => {
    console.error('Donation payment error:', error);
    alert('Erreur lors du paiement: ' + error.message);
    setIsProcessing(false);
  };

  const finalAmount = customAmount ? parseFloat(customAmount) : donationAmount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mb-6 shadow-lg">
            <Heart className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Faire un Don
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soutenez notre action caritative. Chaque contribution fait la différence.
          </p>
        </motion.div>

        {/* Step 1: Amount Selection */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Choisissez votre montant
            </h2>

            {/* Suggested Amounts */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {suggestedAmounts.map((amount) => (
                <motion.button
                  key={amount}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAmountSelect(amount)}
                  className={`p-6 rounded-xl border-2 font-semibold text-lg transition-all ${
                    donationAmount === amount && !customAmount
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-200 hover:border-blue-400 text-gray-700'
                  }`}
                >
                  {amount}€
                </motion.button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ou entrez un montant personnalisé
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Euro className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  placeholder="Montant personnalisé"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-lg font-semibold"
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Montant minimum: 1€
              </p>
            </div>

            {/* Donor Information */}
            <div className="mb-8 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Vos informations
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={donorInfo.firstName}
                    onChange={handleDonorInfoChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={donorInfo.lastName}
                    onChange={handleDonorInfoChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={donorInfo.email}
                  onChange={handleDonorInfoChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                  required
                />
                <p className="mt-1 text-sm text-gray-500">
                  Pour votre reçu fiscal
                </p>
              </div>
            </div>

            {/* Total Amount Display */}
            {finalAmount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6"
              >
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-gray-700">
                    Montant de votre don:
                  </span>
                  <span className="text-3xl font-bold text-blue-600">
                    {finalAmount.toFixed(2)}€
                  </span>
                </div>
              </motion.div>
            )}

            {/* Continue Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinueToPayment}
              disabled={!finalAmount || finalAmount < 1}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <span>Continuer vers le paiement</span>
              <Lock className="h-5 w-5" />
            </motion.button>

            {/* Security Info */}
            <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Shield className="h-4 w-4" />
                <span>Paiement sécurisé</span>
              </div>
              <span className="text-gray-300">•</span>
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4" />
                <span>Reçu fiscal</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <button
              onClick={() => setStep(1)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Retour</span>
            </button>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Paiement sécurisé
            </h2>

            {/* Donation Summary */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700">Donateur:</span>
                <span className="font-semibold text-gray-900">
                  {donorInfo.firstName} {donorInfo.lastName}
                </span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700">Email:</span>
                <span className="font-semibold text-gray-900">{donorInfo.email}</span>
              </div>
              <div className="h-px bg-gray-200 my-4"></div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-700">Montant du don:</span>
                <span className="text-2xl font-bold text-blue-600">
                  {finalAmount.toFixed(2)}€
                </span>
              </div>
            </div>

            {/* Stripe Payment Form */}
            <PaymentStep
              amount={finalAmount} // Send in euros, backend will convert to cents
              onPaymentSuccess={handlePaymentSuccess}
              onPaymentError={handlePaymentError}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
              buttonText="Faire un don"
            />
          </motion.div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Merci pour votre générosité !
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              Votre don de <strong className="text-blue-600">{finalAmount.toFixed(2)}€</strong> a été reçu avec succès.
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Détails de la transaction</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Donateur:</span>
                  <span className="font-medium text-gray-900">
                    {donorInfo.firstName} {donorInfo.lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium text-gray-900">{donorInfo.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Montant:</span>
                  <span className="font-medium text-gray-900">{finalAmount.toFixed(2)}€</span>
                </div>
                {paymentIntent && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Référence:</span>
                    <span className="font-mono text-xs text-gray-900">
                      {paymentIntent.id}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <p className="text-sm text-blue-900">
                <strong>Reçu fiscal:</strong> Un reçu fiscal vous sera envoyé par email à l'adresse {donorInfo.email} dans les prochaines 24 heures.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg px-12 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Retour à l'accueil
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Donation;

