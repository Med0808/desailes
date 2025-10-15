import { motion } from 'framer-motion';
import { Shirt, Package, Gift, Sparkles, Ticket, TrendingUp } from 'lucide-react';

const ContestRules = ({ className = "", showExamples = true, compact = false }) => {
  const cardVariants = {
    initial: { opacity: 0, y: 30, scale: 0.9 },
    animate: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }
    }),
    hover: {
      y: -12,
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }
    },
    focus: {
      y: -12,
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`mb-6 ${className}`}
    >
      <div className="text-center">
        
                <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-4'} gap-4 max-w-6xl mx-auto`}>
                  {/* Card 1 - T-Shirt */}
                  <motion.div
                    custom={0}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    whileFocus="focus"
                    variants={cardVariants}
                    tabIndex={0}
                    className="group relative bg-gradient-to-br from-white via-blue-50/40 to-purple-50/30 rounded-2xl p-4 shadow-xl border-2 border-white/50 backdrop-blur-sm h-full flex flex-col overflow-hidden focus:outline-none focus:border-blue-500 focus:bg-gradient-to-br focus:from-blue-50 focus:via-blue-100 focus:to-blue-200/50"
                    style={{
                      boxShadow: '0 10px 40px rgba(59, 130, 246, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
                    }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Glow effect on hover and focus */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 group-focus-within:opacity-30 blur-xl transition-all duration-500"></div>
                    
                    <div className="relative text-center flex flex-col h-full z-10">
                      <div className="relative w-12 h-12 mx-auto mb-3">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur-lg opacity-50 group-hover:opacity-70 group-focus-within:opacity-80 transition-opacity"></div>
                        <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 group-focus-within:rotate-6 group-focus-within:scale-110 transition-all duration-300 shadow-lg">
                          <Shirt className="w-6 h-6 text-white group-hover:scale-110 group-focus-within:scale-110 transition-transform" />
                        </div>
                      </div>
                      <h4 className="text-base font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent mb-2 group-hover:scale-105 group-focus-within:scale-105 transition-transform min-h-[2.5rem] flex items-center justify-center">
                        T-Shirt DES AILES POUR TOUS
                      </h4>
                      <div className="min-h-[2.5rem] flex items-center justify-center mb-2">
                        <p className="text-gray-700 font-semibold text-sm">26,99€ + 4,90€ livraison</p>
                      </div>
                      <div className="mt-auto">
                        <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/50 group-focus-within:shadow-2xl group-focus-within:shadow-blue-500/60 transition-all transform group-hover:scale-105 group-focus-within:scale-105">
                          <Ticket className="inline-block w-3 h-3 mr-1 -mt-0.5" />
                          1 droit de participation
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Card 2 - Mystery Box */}
                  <motion.div
                    custom={1}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    whileFocus="focus"
                    variants={cardVariants}
                    tabIndex={0}
                    className="group relative bg-gradient-to-br from-white via-indigo-50/40 to-pink-50/30 rounded-2xl p-4 shadow-xl border-2 border-white/50 backdrop-blur-sm h-full flex flex-col overflow-hidden focus:outline-none focus:border-blue-500 focus:bg-gradient-to-br focus:from-blue-50 focus:via-blue-100 focus:to-blue-200/50"
                    style={{
                      boxShadow: '0 10px 40px rgba(99, 102, 241, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
                    }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Glow effect on hover and focus */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 group-focus-within:opacity-30 blur-xl transition-all duration-500"></div>
                    
                    <div className="relative text-center flex flex-col h-full z-10">
                      <div className="relative w-12 h-12 mx-auto mb-3">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur-lg opacity-50 group-hover:opacity-70 group-focus-within:opacity-80 transition-opacity"></div>
                        <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 group-focus-within:rotate-6 group-focus-within:scale-110 transition-all duration-300 shadow-lg">
                          <Package className="w-6 h-6 text-white group-hover:scale-110 group-focus-within:scale-110 transition-transform" />
                        </div>
                      </div>
                      <h4 className="text-base font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent mb-2 group-hover:scale-105 group-focus-within:scale-105 transition-transform min-h-[2.5rem] flex items-center justify-center">
                        Mystery Box
                      </h4>
                      <div className="min-h-[2.5rem] flex flex-col items-center justify-center mb-2">
                        <p className="text-gray-600 text-xs font-medium">Foot / Top14 / F1</p>
                        <p className="text-gray-700 font-semibold text-sm">47,99€ + 4,90€ livraison</p>
                      </div>
                      <div className="mt-auto">
                        <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/50 group-focus-within:shadow-2xl group-focus-within:shadow-blue-500/60 transition-all transform group-hover:scale-105 group-focus-within:scale-105">
                          <Ticket className="inline-block w-3 h-3 mr-1 -mt-0.5" />
                          2 droits de participation
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Card 3 - Mystery Box NBA */}
                  <motion.div
                    custom={2}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    whileFocus="focus"
                    variants={cardVariants}
                    tabIndex={0}
                    className="group relative bg-gradient-to-br from-white via-orange-50/40 to-red-50/30 rounded-2xl p-4 shadow-xl border-2 border-white/50 backdrop-blur-sm h-full flex flex-col overflow-hidden focus:outline-none focus:border-blue-500 focus:bg-gradient-to-br focus:from-blue-50 focus:via-blue-100 focus:to-blue-200/50"
                    style={{
                      boxShadow: '0 10px 40px rgba(249, 115, 22, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
                    }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Glow effect on hover and focus */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 group-focus-within:opacity-30 blur-xl transition-all duration-500"></div>
                    
                    <div className="relative text-center flex flex-col h-full z-10">
                      <div className="relative w-12 h-12 mx-auto mb-3">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur-lg opacity-50 group-hover:opacity-70 group-focus-within:opacity-80 transition-opacity"></div>
                        <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 group-focus-within:rotate-6 group-focus-within:scale-110 transition-all duration-300 shadow-lg">
                          <Gift className="w-6 h-6 text-white group-hover:scale-110 group-focus-within:scale-110 transition-transform" />
                        </div>
                      </div>
                      <h4 className="text-base font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent mb-2 group-hover:scale-105 group-focus-within:scale-105 transition-transform min-h-[2.5rem] flex items-center justify-center">
                        Mystery Box NBA
                      </h4>
                      <div className="min-h-[2.5rem] flex items-center justify-center mb-2">
                        <p className="text-gray-700 font-semibold text-sm">64,99€ + 4,90€ livraison</p>
                      </div>
                      <div className="mt-auto">
                        <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/50 group-focus-within:shadow-2xl group-focus-within:shadow-blue-500/60 transition-all transform group-hover:scale-105 group-focus-within:scale-105">
                          <Ticket className="inline-block w-3 h-3 mr-1 -mt-0.5" />
                          3 droits de participation
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Card 4 - Free Delivery */}
                  <motion.div
                    custom={3}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    whileFocus="focus"
                    variants={cardVariants}
                    tabIndex={0}
                    className="group relative bg-gradient-to-br from-white via-emerald-50/40 to-teal-50/30 rounded-2xl p-4 shadow-xl border-2 border-white/50 backdrop-blur-sm h-full flex flex-col overflow-hidden focus:outline-none focus:border-blue-500 focus:bg-gradient-to-br focus:from-blue-50 focus:via-blue-100 focus:to-blue-200/50"
                    style={{
                      boxShadow: '0 10px 40px rgba(16, 185, 129, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
                    }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Glow effect on hover and focus */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 group-focus-within:opacity-30 blur-xl transition-all duration-500"></div>
                    
                    <div className="relative text-center flex flex-col h-full z-10">
                      <div className="relative w-12 h-12 mx-auto mb-3">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur-lg opacity-50 group-hover:opacity-70 group-focus-within:opacity-80 transition-opacity"></div>
                        <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 group-focus-within:rotate-6 group-focus-within:scale-110 transition-all duration-300 shadow-lg">
                          <Sparkles className="w-6 h-6 text-white group-hover:scale-110 group-focus-within:scale-110 transition-transform animate-pulse" />
                        </div>
                      </div>
                      <h4 className="text-base font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent mb-2 group-hover:scale-105 group-focus-within:scale-105 transition-transform min-h-[2.5rem] flex items-center justify-center">
                        Livraison gratuite
                      </h4>
                      <div className="min-h-[2.5rem] flex items-center justify-center mb-2">
                        <p className="text-gray-700 font-semibold text-sm">À partir de 2 articles</p>
                      </div>
                      <div className="mt-auto">
                        <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/50 group-focus-within:shadow-2xl group-focus-within:shadow-blue-500/60 transition-all transform group-hover:scale-105 group-focus-within:scale-105">
                          <TrendingUp className="inline-block w-3 h-3 mr-1 -mt-0.5" />
                          ou code promo
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
        
        {showExamples && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-4 max-w-5xl mx-auto"
          >
            <div className="relative bg-gradient-to-br from-white via-blue-50/40 to-purple-50/30 rounded-2xl p-4 shadow-xl border-2 border-white/50 backdrop-blur-sm overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="space-y-2.5">
                  {/* Example 1 */}
                  <motion.div 
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-wrap items-center justify-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl p-3 shadow-md hover:shadow-lg transition-all"
                  >
                    <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1.5 rounded-lg font-semibold text-xs shadow-md hover:shadow-lg transition-shadow">
                      1 T-Shirt DES AILES POUR TOUS
                    </span>
                    <span className="text-gray-400 text-base font-bold">+</span>
                    <span className="bg-gradient-to-r from-indigo-500 to-pink-600 text-white px-3 py-1.5 rounded-lg font-semibold text-xs shadow-md hover:shadow-lg transition-shadow">
                      1 Mystery Box Top14
                    </span>
                    <span className="text-gray-400 text-base font-bold">=</span>
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-lg animate-pulse flex items-center gap-1.5">
                      <Ticket className="w-3 h-3" />
                      3 droits de participation
                    </span>
                  </motion.div>
                  
                  {/* Example 2 */}
                  <motion.div 
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-wrap items-center justify-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl p-3 shadow-md hover:shadow-lg transition-all"
                  >
                    <span className="bg-gradient-to-r from-indigo-500 to-pink-600 text-white px-3 py-1.5 rounded-lg font-semibold text-xs shadow-md hover:shadow-lg transition-shadow">
                      1 Mystery Box F1
                    </span>
                    <span className="text-gray-400 text-base font-bold">+</span>
                    <span className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-3 py-1.5 rounded-lg font-semibold text-xs shadow-md hover:shadow-lg transition-shadow">
                      1 Mystery Box NBA
                    </span>
                    <span className="text-gray-400 text-base font-bold">=</span>
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-lg animate-pulse flex items-center gap-1.5">
                      <Ticket className="w-3 h-3" />
                      5 droits de participation
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ContestRules;
