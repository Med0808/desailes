import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, Crown, Award, Ticket } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  selectCartItems, 
  selectTotalItems, 
  selectTotalPrice, 
  selectTotalTickets,
  selectTicketBreakdown,
  selectFreeShippingEligible,
  selectShippingCost,
  updateQuantity, 
  removeFromCart, 
  clearCart 
} from '../store/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const getTotalItems = useSelector(selectTotalItems);
  const getTotalPrice = useSelector(selectTotalPrice);
  const getTotalTickets = useSelector(selectTotalTickets);
  const ticketBreakdown = useSelector(selectTicketBreakdown);
  const isFreeShippingEligible = useSelector(selectFreeShippingEligible);
  const shippingCost = useSelector(selectShippingCost);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-100 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="text-8xl mb-6">🎫</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Aucun ticket dans votre panier</h2>
          <p className="text-gray-600 mb-8 text-lg">Achetez des t-shirts pour gagner des tickets de participation au concours Ferrari !</p>
          <Link
            to="/products"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-2xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Crown className="mr-3 h-6 w-6" />
            Gagner des tickets
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >

          {/* Ticket Summary */}
          <div className="relative rounded-3xl p-8 text-white text-center mb-8 shadow-2xl overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src="/banner ferrari 2.png"
                alt="Ferrari Banner"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/60"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Vous avez {getTotalTickets} droit{getTotalTickets > 1 ? 's' : ''} de participation !</h2>
              <p className="text-xl opacity-90 mb-6">
                Plus vous avez de droits de participation, plus vous avez de chances de remporter une Ferrari ou la voiture mystère !
              </p>
            </div>
          </div>
        </motion.div>

        {/* Detailed Ticket Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">📊 Détail de vos tickets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ticketBreakdown.tshirts.count > 0 && (
                <div className="bg-red-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-red-600">{ticketBreakdown.tshirts.tickets}</div>
                  <div className="text-sm text-red-700">{ticketBreakdown.tshirts.label} ({ticketBreakdown.tshirts.count})</div>
                  <div className="text-xs text-gray-600">1 droit de participation chacun</div>
                </div>
              )}
              {ticketBreakdown.mysteryBoxFoot.count > 0 && (
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{ticketBreakdown.mysteryBoxFoot.tickets}</div>
                  <div className="text-sm text-blue-700">{ticketBreakdown.mysteryBoxFoot.label} ({ticketBreakdown.mysteryBoxFoot.count})</div>
                  <div className="text-xs text-gray-600">2 droits de participation chacun</div>
                </div>
              )}
              {ticketBreakdown.mysteryBoxNBA.count > 0 && (
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{ticketBreakdown.mysteryBoxNBA.tickets}</div>
                  <div className="text-sm text-purple-700">{ticketBreakdown.mysteryBoxNBA.label} ({ticketBreakdown.mysteryBoxNBA.count})</div>
                  <div className="text-xs text-gray-600">3 droits de participation chacun</div>
                </div>
              )}
              {ticketBreakdown.mysteryBoxOther.count > 0 && (
                <div className="bg-green-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">{ticketBreakdown.mysteryBoxOther.tickets}</div>
                  <div className="text-sm text-green-700">{ticketBreakdown.mysteryBoxOther.label} ({ticketBreakdown.mysteryBoxOther.count})</div>
                  <div className="text-xs text-gray-600">2 droits de participation chacun</div>
                </div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 text-center">
              <div className="text-3xl font-bold text-gray-900">Total: {ticketBreakdown.total} droits de participation</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">Cart Items</h2>
                  <button
                    onClick={() => dispatch(clearCart())}
                    className="text-sm text-red-600 hover:text-red-700 transition-colors duration-200"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {items.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${item.selectedSize || 'no-size'}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="p-6"
                  >
                    <div className="flex items-center space-x-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={item.picture || item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                          onError={(e) => {
                            // Try fallback image if picture fails
                            if (item.image && e.target.src !== item.image) {
                              e.target.src = item.image;
                            } else {
                              // Show placeholder if all fail
                              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                            }
                          }}
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 truncate">
                          {item.name}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <p className="text-sm text-gray-500">{item.category}</p>
                          {item.selectedSize && (
                            <>
                              <span className="text-gray-300">•</span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] text-white shadow-sm">
                                Taille: {item.selectedSize}
                              </span>
                            </>
                          )}
                        </div>
                        <div className="mt-2">
                          <p className="text-lg font-semibold text-gray-900">
                            {parseFloat(item.price.toString().replace(',', '.')).toFixed(2)}€
                          </p>
                          {item['frais de livraison'] && (
                            <p className="text-sm text-gray-600">
                              + {parseFloat(item['frais de livraison'].toString().replace(',', '.')).toFixed(2)}€ de frais de livraison
                            </p>
                          )}
                          {item.totalPrice && (
                            <p className="text-sm font-bold text-red-600">
                              Total: {parseFloat(item.totalPrice.toString().replace(',', '.')).toFixed(2)}€
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => dispatch(updateQuantity({ id: item.id, selectedSize: item.selectedSize, quantity: item.quantity - 1 }))}
                          className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                        >
                          <Minus className="h-4 w-4 text-gray-600" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => dispatch(updateQuantity({ id: item.id, selectedSize: item.selectedSize, quantity: item.quantity + 1 }))}
                          className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                        >
                          <Plus className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>

                      {/* Total Price */}
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">
                          {(() => {
                            const basePrice = parseFloat(item.price.toString().replace(',', '.')) * item.quantity;
                            // Only add delivery fee if free shipping doesn't apply
                            const deliveryFee = !isFreeShippingEligible && item['frais de livraison'] ? 
                              parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0;
                            return (basePrice + deliveryFee).toFixed(2);
                          })()}€
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => dispatch(removeFromCart({ id: item.id, selectedSize: item.selectedSize }))}
                        className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-lg shadow-md p-6 sticky top-8"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Résumé de vos tickets</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total ({getTotalItems} articles)</span>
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
                  <span className="text-gray-600">Tickets gagnés</span>
                  <span className="font-bold text-blue-600">{getTotalTickets}</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {(() => {
                        const baseTotal = items.reduce((total, item) => total + (parseFloat(item.price.toString().replace(',', '.')) * item.quantity), 0);
                        return (baseTotal + shippingCost).toFixed(2);
                      })()}€
                    </span>
                  </div>
                </div>
              </div>

              {/* Ticket Info */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Ticket className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-gray-900">Tickets de participation</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Vous recevrez {getTotalTickets} code{getTotalTickets > 1 ? 's' : ''} unique{getTotalTickets > 1 ? 's' : ''} après votre achat
                </p>
                <div className="text-xs text-gray-500">
                  Chaque t-shirt = 1 ticket + bonus pour 5+ t-shirts
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold py-4 px-6 rounded-2xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 text-center block shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Crown className="h-5 w-5" />
                  <span>Finaliser et gagner mes tickets</span>
                </div>
              </Link>

              <Link
                to="/products"
                className="w-full mt-3 bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-center block"
              >
                Continue Shopping
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
