import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Package, 
  Edit3, Camera, MapPin, Phone, Mail, Calendar,
  Star, ShoppingBag, Eye, Trash2, Plus, Minus, X, Check, Ticket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  getBuyerOrders, 
  getBuyerParticipationCodes
} from '../services/buyerService';
import { addToCart } from '../store/cartSlice';
import { updateBuyerProfile } from '../services/buyerService';
import { useDispatch } from 'react-redux';

const MyAccount = () => {
  const { currentUser, logout, updateUserProfile } = useAuth();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    displayName: currentUser?.displayName || '',
    email: currentUser?.email || '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  });

  // Real data from Firebase
  
  const [orders, setOrders] = useState([]);
  const [participationCodes, setParticipationCodes] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Load data from Firebase
  useEffect(() => {
    const loadBuyerData = async () => {
      if (!currentUser) {
        console.log('⚠️ No user logged in, skipping data load');
        setLoading(false);
        return;
      }

      try {
        console.log('🔄 Loading buyer data for user:', currentUser.uid);
        setLoading(true);
        
        const [ordersData, codesData] = await Promise.all([
          getBuyerOrders(currentUser.uid),
          getBuyerParticipationCodes(currentUser.uid)
        ]);

        console.log('📦 Orders loaded:', ordersData);
        console.log('🎫 Participation codes loaded:', codesData);
        

        setOrders(ordersData);
        setParticipationCodes(codesData);
        
        console.log('✅ All buyer data loaded successfully');
      } catch (error) {
        console.error('❌ Error loading buyer data:', error);
        console.error('❌ Error details:', error.message);
        console.error('❌ Error stack:', error.stack);
      } finally {
        setLoading(false);
      }
    };

    loadBuyerData();
  }, [currentUser]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleProfileUpdate = async () => {
    try {
      // Update Firebase Auth profile (displayName + email)
      await updateUserProfile({
        displayName: profileData.displayName,
        email: profileData.email
      });
      // Update Firestore Buyer profile document
      await updateBuyerProfile(currentUser.uid, {
        displayName: profileData.displayName,
        email: profileData.email,
        phone: profileData.phone,
        address: profileData.address,
        city: profileData.city,
        zipCode: profileData.zipCode
      });
      alert('Profil mis à jour avec succès');
      setIsEditingProfile(false);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil:', error);
      alert("Échec de la mise à jour du profil: " + (error?.message || 'Erreur inconnue'));
    }
  };

  

  const handleAddToCart = (item) => {
    dispatch(addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      picture: item.picture,
      category: item.category || 'Product',
      quantity: 1
    }));
    alert('Produit ajouté au panier !');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Veuillez vous connecter</h1>
          <p className="text-gray-600">Vous devez être connecté pour voir votre compte.</p>
          <button
            onClick={() => window.location.href = '/login'}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Aperçu', icon: User },
    { id: 'orders', label: 'Commandes', icon: Package },
    { id: 'codes', label: 'Codes de participation', icon: Ticket }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-white" />
              </div>
              <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Camera className="h-3 w-3 text-white" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{currentUser.displayName || 'Utilisateur'}</h2>
              <p className="text-gray-600">{currentUser.email}</p>
              <p className="text-sm text-gray-500">Membre depuis {new Date(currentUser.metadata.creationTime).getFullYear()}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditingProfile(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Edit3 className="h-4 w-4" />
            <span>Modifier le profil</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total des commandes</p>
              <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Codes de participation</p>
              <p className="text-2xl font-bold text-gray-900">{participationCodes.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Ticket className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </motion.div>

        
      </div>

      {/* Recent Orders Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
          <button 
            onClick={() => setActiveTab('orders')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Voir tout
          </button>
        </div>
        {orders.length === 0 ? (
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucune commande pour le moment</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div key={order.orderNumber} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">#{order.orderNumber}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{order.total.toFixed(2)}€</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.status === 'delivered' ? 'Livrée' : order.status === 'shipped' ? 'Expédiée' : order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Participation Codes Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow-sm border-2 border-blue-200 p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Ticket className="h-5 w-5 mr-2 text-blue-600" />
            Vos codes de participation
          </h3>
          <button 
            onClick={() => setActiveTab('codes')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Voir tout
          </button>
        </div>
        {participationCodes.length === 0 ? (
          <div className="text-center py-4">
            <Ticket className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucun code de participation pour le moment</p>
            <p className="text-sm text-gray-400 mt-1">Effectuez un achat pour obtenir des codes !</p>
          </div>
        ) : (
          <div>
            <p className="text-center text-3xl font-bold text-blue-600 mb-2">
              {participationCodes.length}
            </p>
            <p className="text-center text-gray-700">
              codes disponibles pour le tirage Ferrari
            </p>
            <p className="text-center text-sm text-gray-500 mt-2">
              🏎️ Bonne chance !
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Historique des commandes</h3>
        {orders.length === 0 ? (
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucune commande pour le moment</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.orderNumber} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">Commande #{order.orderNumber}</p>
                    <p className="text-sm text-gray-600">
                      Passée le {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{order.total.toFixed(2)}€</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Participation Codes for this order */}
                {(order['code participation'] || order.participationCodes) && (
                  <div className="bg-blue-50 rounded-lg p-3 mb-3">
                    <p className="text-xs font-semibold text-blue-900 mb-2">
                      🎫 {(order['code participation'] || order.participationCodes).length} Code(s) de participation
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(order['code participation'] || order.participationCodes).slice(0, 3).map((code, idx) => (
                        <span key={idx} className="text-xs font-mono bg-white px-2 py-1 rounded border border-blue-200">
                          {code}
                        </span>
                      ))}
                      {(order['code participation'] || order.participationCodes).length > 3 && (
                        <span className="text-xs text-blue-600">
                          +{(order['code participation'] || order.participationCodes).length - 3} de plus
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">{order.items.length} article(s)</p>
                  <button 
                    onClick={() => setSelectedOrder(order)}
                    className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Voir les détails</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderParticipationCodes = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow-sm border-2 border-blue-200 p-6">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            🎫 Vos codes de participation
          </h3>
          <p className="text-gray-600">
            Utilisez ces codes pour participer au tirage Ferrari !
          </p>
          <div className="mt-4">
            <p className="text-4xl font-bold text-blue-600">{participationCodes.length}</p>
            <p className="text-sm text-gray-600">Nombre total de codes disponibles</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tous les codes</h3>
        {participationCodes.length === 0 ? (
          <div className="text-center py-8">
            <Ticket className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucun code de participation pour le moment</p>
            <p className="text-sm text-gray-400 mt-1">Effectuez un achat pour obtenir des codes !</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {participationCodes.map((codeData, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-white to-blue-50 rounded-lg p-4 border-2 border-blue-300 shadow-md hover:shadow-lg transition-shadow"
              >
                <p className="text-xs text-gray-500 mb-1">Code n°{index + 1}</p>
                <p className="text-lg font-mono font-bold text-blue-600 mb-2">{codeData.code}</p>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Commande : {codeData.orderNumber}</p>
                  <p>Date : {new Date(codeData.orderDate).toLocaleDateString()}</p>
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    codeData.used ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'
                  }`}>
                    {codeData.used ? 'Utilisé' : 'Actif'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  

  

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de votre compte...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mon Compte</h1>
          <p className="text-gray-600">Gérez les paramètres et préférences de votre compte</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-8">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium text-sm">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'orders' && renderOrders()}
                {activeTab === 'codes' && renderParticipationCodes()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Profile Edit Modal */}
        {isEditingProfile && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Modifier le profil</h3>
                <button
                  onClick={() => setIsEditingProfile(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                  <input
                    type="text"
                    value={profileData.displayName}
                    onChange={(e) => setProfileData({...profileData, displayName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setIsEditingProfile(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleProfileUpdate}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Enregistrer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Détails de la commande</h3>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Numéro de commande</p>
                  <p className="font-semibold text-gray-900">{selectedOrder.orderNumber}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Articles</p>
                  <div className="mt-2 space-y-2">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">Qté : {item.quantity} {item.selectedSize && `• Taille : ${item.selectedSize}`}</p>
                        </div>
                        <p className="font-semibold">{item.totalWithDelivery.toFixed(2)}€</p>
                      </div>
                    ))}
                  </div>
                </div>

                {(selectedOrder['code participation'] || selectedOrder.participationCodes) && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Participation Codes</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(selectedOrder['code participation'] || selectedOrder.participationCodes).map((code, idx) => (
                        <p key={idx} className="text-xs font-mono bg-white px-2 py-1 rounded border border-blue-200">
                          {code}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <p className="font-semibold">Total</p>
                    <p className="font-bold text-lg">{selectedOrder.total.toFixed(2)}€</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAccount;
