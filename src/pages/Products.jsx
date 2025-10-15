import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Grid3X3, Shirt, Package
} from 'lucide-react';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import LoadingSpinner from '../components/LoadingSpinner';
import ContestRules from '../components/ContestRules';

const Products = () => {
  const { products, loading, error } = useProducts();
  const [activeTab, setActiveTab] = useState('tshirts');

  // Filter products based on active tab
  const filteredProducts = products?.filter(product => {
    if (activeTab === 'tshirts') {
      return product.category === 'tshirt' || product.name?.toLowerCase().includes('t-shirt') || product.name?.toLowerCase().includes('tshirt');
    } else if (activeTab === 'mystery') {
      return product.category === 'mystery' || product.name?.toLowerCase().includes('mystery') || product.name?.toLowerCase().includes('box');
    }
    return true;
  }) || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Erreur de chargement</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Modern Blue Background Design */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200"></div>
      {/* Soft radial blue glow overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `
          radial-gradient(1200px 600px at 10% 0%, rgba(59, 130, 246, 0.12), transparent 60%),
          radial-gradient(800px 500px at 90% 80%, rgba(29, 78, 216, 0.15), transparent 55%)
        `
      }}></div>
      
      {/* Animated Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating circles */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-[#1D4ED8]/10 to-[#2563EB]/20 rounded-full animate-pulse"></div>
        <div className="absolute top-1/4 -left-32 w-72 h-72 bg-gradient-to-br from-[#2563EB]/15 to-[#1D4ED8]/25 rounded-full animate-bounce" style={{animationDuration: '6s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-br from-[#1D4ED8]/18 to-[#2563EB]/28 rounded-full animate-pulse" style={{animationDuration: '4s'}}></div>
        
        {/* Geometric patterns */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-[#1D4ED8]/10 to-transparent transform rotate-45 animate-spin" style={{animationDuration: '20s'}}></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-br from-[#2563EB]/15 to-transparent transform rotate-12 animate-pulse" style={{animationDuration: '3s'}}></div>
        
        {/* Floating dots */}
        <div className="absolute top-1/3 left-1/3 w-4 h-4 bg-[#1D4ED8]/30 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-[#2563EB]/40 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-[#1D4ED8]/50 rounded-full animate-ping" style={{animationDelay: '3s'}}></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(29, 78, 216, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(29, 78, 216, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
      </div>
      
      {/* Content with backdrop blur */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Enhanced Products Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >

          {/* Règlement du jeu-concours */}
          <ContestRules />

          {/* Tab Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center mb-8"
          >
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 shadow-xl border border-white/30">
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab('tshirts')}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'tshirts'
                      ? 'bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Shirt className="h-5 w-5" />
                  <span>T‑shirts</span>
                </button>
                <button
                  onClick={() => setActiveTab('mystery')}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'mystery'
                      ? 'bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Package className="h-5 w-5" />
                  <span>Boîtes mystère</span>
                </button>
              </div>
            </div>
            </motion.div>

          {/* Products Count & Info */}
          {filteredProducts && filteredProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center space-x-4 bg-white/80 backdrop-blur-md rounded-2xl px-6 py-3 shadow-xl border border-white/30">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] rounded-full"></div>
                  <span className="text-lg font-semibold text-gray-900">
                    {filteredProducts.length} {activeTab === 'tshirts' ? 't-shirt' : 'mystery box'}{filteredProducts.length > 1 ? 's' : ''} disponible{filteredProducts.length > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="w-px h-6 bg-gray-300"></div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Total tickets possibles:</span>
                  <span className="text-lg font-bold text-red-600">{filteredProducts.length}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Products Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredProducts?.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </motion.div>

        {/* No Results */}
        {(!filteredProducts || filteredProducts.length === 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
              {activeTab === 'tshirts' ? (
                <Shirt className="h-16 w-16 text-gray-400" />
              ) : (
                <Package className="h-16 w-16 text-gray-400" />
              )}
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Aucun {activeTab === 'tshirts' ? 't-shirt' : 'mystery box'} disponible
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
              Il n'y a actuellement aucun {activeTab === 'tshirts' ? 't-shirt' : 'mystery box'} disponible dans cette catégorie.
            </p>
          </motion.div>
        )}

        {/* CTA Section - Concours */}
      </div>
    </div>
  );
};

export default Products;
