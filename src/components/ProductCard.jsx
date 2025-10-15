import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { getProductImageUrl } from '../utils/imageUtils';
import { useState, useEffect } from 'react';
 

const ProductCard = ({ product, showAddToCart = true }) => {
  const dispatch = useDispatch();
  const [selectedSize, setSelectedSize] = useState(null);
  const [showSizeError, setShowSizeError] = useState(false);
 

  

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if product has sizes and if size is selected
    if (product.size && product.size.length > 0 && !selectedSize) {
      setShowSizeError(true);
      setTimeout(() => setShowSizeError(false), 3000); // Hide error after 3 seconds
      return;
    }
    
    // Add product with selected size to cart
    const productToAdd = selectedSize 
      ? { ...product, selectedSize }
      : product;
    
    dispatch(addToCart(productToAdd));
    alert('Product added to cart!');
    setShowSizeError(false);
  };

  const handleSizeSelect = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(size);
    setShowSizeError(false);
  };


  const discountPercentage = product.originalPrice 
    ? Math.round(((parseFloat(product.originalPrice.toString().replace(',', '.')) - parseFloat(product.price.toString().replace(',', '.'))) / parseFloat(product.originalPrice.toString().replace(',', '.'))) * 100)
    : 0;

  // Calculate participation rights based on price and category (matching ContestRules)
  const getParticipationRights = () => {
    const price = parseFloat(product.price.toString().replace(',', '.'));
    const category = product.category?.toLowerCase() || '';
    const name = product.name?.toLowerCase() || '';
    
    // Check if it's a Mystery Box by category or name
    const isMysteryBox = category.includes('mystery') || name.includes('mystery') || name.includes('box');
    
    // Mystery Box NBA: 64.99€ = 3 participations
    if (isMysteryBox && (name.includes('nba') || price >= 60)) {
      return 3;
    }
    // Mystery Box (Foot/Top14/F1): 47.99€ = 2 participations
    else if (isMysteryBox && (name.includes('top14') || name.includes('foot') || name.includes('f1') || (price >= 40 && price < 60))) {
      return 2;
    }
    // T-Shirt DES AILES POUR TOUS: 26.99€ = 1 participation
    else {
      return 1;
    }
  };

  const participationRights = getParticipationRights();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-gradient-to-br from-white via-gray-50/30 to-blue-50/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden h-full flex flex-col border-2 border-white/80 hover:border-blue-200/50"
      style={{
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
      }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-10 pointer-events-none"></div>
      
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 -z-10"></div>
      
      <Link to={`/products/${product.id}`} className="block h-full flex flex-col">
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={getProductImageUrl(product)}
            alt={product.name}
            className="w-full aspect-square object-contain bg-gradient-to-br from-gray-50 to-blue-50/30 group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              console.log('Image failed to load:', e.target.src);
              
              // If it's an Imgur album URL, try different approaches
              if (product.picture && product.picture.includes('imgur.com/a/')) {
                const albumId = product.picture.split('/a/')[1];
                const attempts = [
                  `https://i.imgur.com/${albumId}.jpg`,
                  `https://i.imgur.com/${albumId}.png`,
                  `https://i.imgur.com/${albumId}.gif`,
                  `https://i.imgur.com/${albumId}.webp`,
                  product.picture // Original URL as last resort
                ];
                
                // Find the next attempt
                const currentIndex = attempts.indexOf(e.target.src);
                if (currentIndex < attempts.length - 1) {
                  const nextUrl = attempts[currentIndex + 1];
                  console.log('Trying next Imgur approach:', nextUrl);
                  e.target.src = nextUrl;
                  return;
                }
              }
              
              // Try original picture URL if converted URL failed
              if (product.picture && e.target.src !== product.picture) {
                console.log('Trying original picture URL:', product.picture);
                e.target.src = product.picture;
              } else if (product.image && e.target.src !== product.image) {
                console.log('Trying fallback image:', product.image);
                e.target.src = product.image;
              } else {
                // If all fail, show a placeholder
                console.log('All image attempts failed, showing placeholder');
                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
              }
            }}
            onLoad={(e) => {
              console.log('Image loaded successfully:', e.target.src);
            }}
          />
          
          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute top-2 left-2 bg-gradient-to-r from-red-500 via-red-600 to-pink-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-lg backdrop-blur-sm border border-white/20"
            >
              -{discountPercentage}%
            </motion.div>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="absolute top-2 right-2 flex flex-col space-y-1">
              {product.tags.map((tag, index) => (
                <motion.span
                  key={index}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-0.5 rounded-lg text-[10px] font-bold shadow-lg backdrop-blur-sm border border-white/20"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          )}

          
        </div>

        <div className="p-2.5 flex-grow flex flex-col relative">
          {/* Ticket Info Badge - More compact and modern */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-1.5 bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] text-white px-2 py-1 rounded-lg shadow-md">
              <span className="text-[10px]">🎫</span>
              <span className="text-[9px] font-bold leading-tight">
                {participationRights} {participationRights > 1 ? 'participations' : 'participation'}
              </span>
            </div>
            {/* Category badge */}
            <span className="text-[9px] text-gray-500 font-semibold uppercase tracking-wide bg-gray-100 px-2 py-1 rounded-lg">
              {product.category}
            </span>
          </div>
          
          {/* Product Name - More compact */}
          <h3 className="font-bold text-gray-900 mb-1.5 line-clamp-2 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 text-xs min-h-[2rem] leading-tight">
            {product.name}
          </h3>

          {/* Price Section - More compact and modern */}
          <div className="mb-2 min-h-[3.5rem]">
            <div className="flex items-baseline space-x-1.5 mb-0.5">
              <span className="text-base font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                {parseFloat(product.price.toString().replace(',', '.')).toFixed(2)}€
              </span>
              {product.originalPrice && (
                <span className="text-[9px] text-gray-400 line-through">
                  {parseFloat(product.originalPrice.toString().replace(',', '.')).toFixed(2)}€
                </span>
              )}
            </div>
            {product['frais de livraison'] && (
              <div className="text-[9px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded inline-block">
                + {parseFloat(product['frais de livraison'].toString().replace(',', '.')).toFixed(2)}€ livraison
              </div>
            )}
            {product.totalPrice && (
              <div className="text-sm font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mt-0.5">
                Total: {parseFloat(product.totalPrice.toString().replace(',', '.')).toFixed(2)}€
              </div>
            )}
          </div>

          {/* Sizes - More compact */}
          <div className="mb-2 min-h-[2.5rem]">
            {product.size && product.size.length > 0 && (
              <>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[9px] text-gray-500 font-semibold uppercase tracking-wide">Tailles:</p>
                  {showSizeError && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-[8px] text-red-600 font-bold"
                    >
                      Sélectionnez une taille
                    </motion.span>
                  )}
                </div>
                <div className="flex flex-wrap gap-0.5">
                  {product.size.map((size, index) => (
                    <button
                      key={index}
                      onClick={(e) => handleSizeSelect(e, size)}
                      className={`px-1.5 py-0.5 text-[9px] rounded font-bold border shadow-sm hover:shadow-md hover:scale-110 transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] text-white border-[#1C1C87]'
                          : showSizeError
                          ? 'bg-gradient-to-br from-red-50 to-red-100 text-red-800 border-red-300 animate-pulse'
                          : 'bg-gradient-to-br from-white to-gray-100 text-gray-800 border-gray-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Add to Cart Button - More modern and compact */}
          <div className="mt-auto pt-1.5">
            {showAddToCart && (product.stock > 0 || product.inStock !== false) && (
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full h-8 flex items-center justify-center space-x-1.5 bg-gradient-to-r from-[#1C1C87] via-[#2D2D9A] to-[#1C1C87] bg-size-200 bg-pos-0 hover:bg-pos-100 text-white px-3 rounded-lg transition-all duration-500 text-[10px] font-bold shadow-lg hover:shadow-xl relative overflow-hidden group/btn"
                style={{
                  backgroundSize: '200% 100%'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                <ShoppingCart className="h-3 w-3 relative z-10" />
                <span className="relative z-10">Ajouter au panier</span>
              </motion.button>
            )}
            <div className="text-center mt-1 h-3">
              <span className="text-[9px] text-gray-500 font-semibold">
                🏎️ Gagne une Ferrari !
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
