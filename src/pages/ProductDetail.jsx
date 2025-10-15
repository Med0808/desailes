import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { getProductById } from '../services/firebaseService';
import { getProductImageUrl, convertImgurUrl } from '../utils/imageUtils';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to parse size field from string format
  const parseSizes = (sizeString) => {
    if (!sizeString) return [];
    if (Array.isArray(sizeString)) return sizeString;
    
    // Handle string format like: "S", "M", "L", "XL"
    try {
      // Remove quotes and split by comma
      const cleaned = sizeString.replace(/"/g, '').replace(/'/g, '');
      return cleaned.split(',').map(s => s.trim()).filter(s => s.length > 0);
    } catch (error) {
      console.error('Error parsing sizes:', error);
      return [];
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const productData = await getProductById(id);
        if (productData) {
          // Parse sizes if they exist
          if (productData.size) {
            productData.size = parseSizes(productData.size);
            // Set first size as default if available
            if (productData.size.length > 0) {
              setSelectedSize(productData.size[0]);
            }
          }
          setProduct(productData);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message || 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error || 'Produit introuvable'}
          </h2>
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Retour aux produits
          </Link>
        </div>
      </div>
    );
  }

  // Create images array with proper image URL handling
  const images = product.images || [getProductImageUrl(product)];
  const discountPercentage = product.originalPrice 
    ? Math.round(((parseFloat(product.originalPrice.toString().replace(',', '.')) - parseFloat(product.price.toString().replace(',', '.'))) / parseFloat(product.originalPrice.toString().replace(',', '.'))) * 100)
    : 0;

  const handleAddToCart = () => {
    // Check if size is required and selected
    if (product.size && product.size.length > 0 && !selectedSize) {
      alert('Veuillez sélectionner une taille');
      return;
    }

    // Check stock availability
    if (product.stock && quantity > product.stock) {
      alert("Quantité demandée indisponible en stock");
      return;
    }

    const productToAdd = {
      ...product,
      selectedSize: selectedSize,
      quantity: quantity
    };

    dispatch(addToCart(productToAdd));
    alert('Produit ajouté au panier !');
  };

  const features = [
    { icon: Truck, title: 'Livraison', description: 'Frais de livraison selon le produit' },
    { icon: Shield, title: 'Paiement Sécurisé', description: '100% sécurisé' },
    { icon: RotateCcw, title: 'Retours Faciles', description: 'Politique de retour 30 jours' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors duration-200">Accueil</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-blue-600 transition-colors duration-200">Produits</Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log('Main image failed to load:', e.target.src);
                  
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
                      console.log('Trying next Imgur approach for main image:', nextUrl);
                      e.target.src = nextUrl;
                      return;
                    }
                  }
                  
                  // Try original picture URL if converted URL failed
                  if (product.picture && e.target.src !== product.picture) {
                    console.log('Trying original picture URL for main image:', product.picture);
                    e.target.src = product.picture;
                  } else if (product.image && e.target.src !== product.image) {
                    console.log('Trying fallback image for main image:', product.image);
                    e.target.src = product.image;
                  } else {
                    // If all fail, show a placeholder
                    console.log('All main image attempts failed, showing placeholder');
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                  }
                }}
                onLoad={(e) => {
                  console.log('Image loaded successfully:', e.target.src);
                }}
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors duration-200 ${
                    selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.log('Thumbnail image failed to load:', e.target.src);
                      // Try original picture URL if converted URL failed
                      if (product.picture && e.target.src !== product.picture) {
                        console.log('Trying original picture URL for thumbnail:', product.picture);
                        e.target.src = product.picture;
                      } else if (product.image && e.target.src !== product.image) {
                        console.log('Trying fallback image for thumbnail:', product.image);
                        e.target.src = product.image;
                      } else {
                        // If all fail, show a placeholder
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                      }
                    }}
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Category & Tags */}
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
                {product.category}
              </span>
              {product.tags && product.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-600 text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Product Name */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">
                {parseFloat(product.price.toString().replace(',', '.')).toFixed(2)}€
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    {parseFloat(product.originalPrice.toString().replace(',', '.')).toFixed(2)}€
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded">
                    -{discountPercentage}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                product.stock > 0 ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <div className="flex flex-col">
                <span className={`font-medium ${
                  product.stock > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {product.stock > 0 ? 'En stock' : 'Rupture de stock'}
                </span>
                {product.stock > 0 && product.stock < 15 && (
                  <span className="text-sm text-orange-600 font-medium animate-pulse">
                    ⚠️ Plus que {product.stock} pièces restantes ! Dépêchez-vous !
                  </span>
                )}
              </div>
            </div>

            {/* Size Selector */}
            {product.size && product.size.length > 0 && (
              <div className="space-y-3">
                <span className="text-gray-700 font-medium">Taille :</span>
                <div className="flex flex-wrap gap-2">
                  {product.size.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 rounded-lg font-medium transition-colors duration-200 ${
                        selectedSize === size
                          ? 'border-blue-600 bg-blue-50 text-blue-600'
                          : 'border-gray-300 hover:border-gray-400 text-gray-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">Quantité :</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {product.stock > 0 && (
              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Ajouter au panier</span>
                </button>
                
              </div>
            )}

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Icon className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Retour aux produits
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
