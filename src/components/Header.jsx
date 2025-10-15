import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, User, LogOut, ChevronDown, Bell, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectTotalItems } from '../store/cartSlice';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const getTotalItems = useSelector(selectTotalItems);
  const { currentUser, logout } = useAuth();
  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Produits', href: '/products' },
    { name: 'Contact', href: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setIsUserMenuOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-xl border-b border-gray-200/50' 
        : 'bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 shadow-2xl'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="relative">
              <img 
                src="/logo.png" 
                alt="Des Ailes pour tous" 
                className={`h-24 w-auto transition-all duration-300 group-hover:scale-105 ${
                  isScrolled ? 'filter brightness-0 saturate-100' : ''
                }`}
              />
              {!isScrolled && (
                <div className="absolute -inset-2 bg-white/20 rounded-full blur-xl group-hover:bg-white/30 transition-all duration-300"></div>
              )}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`group relative px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{item.name}</span>
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  isScrolled ? 'bg-indigo-600' : 'bg-white'
                }`}></div>
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className={`h-5 w-5 transition-colors duration-300 ${
                  isScrolled ? 'text-gray-400' : 'text-white/60'
                }`} />
              </div>
              <input
                type="text"
                placeholder="Rechercher des produits..."
                className={`block w-full pl-12 pr-4 py-3 rounded-2xl text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isScrolled
                    ? 'bg-gray-50 border border-gray-200 placeholder-gray-500 focus:bg-white'
                    : 'bg-white/20 border border-white/30 placeholder-white/70 text-white focus:bg-white/30'
                }`}
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            

            {/* Notifications */}
            <button className={`p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? 'text-gray-600 hover:text-yellow-500 hover:bg-yellow-50' 
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}>
              <Bell className="h-6 w-6" />
            </button>


            {/* Cart */}
            <Link
              to="/cart"
              className={`relative p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50' 
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <ShoppingCart className="h-6 w-6" />
              {getTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {getTotalItems}
                </span>
              )}
            </Link>

            {/* Authentication */}
            <div className="hidden md:flex items-center ml-2">
              {currentUser ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                      isScrolled
                        ? 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      isScrolled ? 'bg-indigo-100 text-indigo-600' : 'bg-white/20 text-white'
                    }`}>
                      {currentUser.displayName?.charAt(0) || 'U'}
                    </div>
                    <span className="text-sm font-medium hidden lg:block">
                      {currentUser.displayName || 'Mon Compte'}
                    </span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  {/* User Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-gray-100">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{currentUser.displayName || 'Utilisateur'}</p>
                        <p className="text-xs text-gray-500">{currentUser.email}</p>
                      </div>
                      <Link
                        to="/my-account"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="h-4 w-4 mr-3" />
                        Mon Compte
                      </Link>
                      <Link
                        to="/settings"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="h-4 w-4 mr-3" />
                        Paramètres
                      </Link>
                      <div className="border-t border-gray-100 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
                      >
                        <LogOut className="h-4 w-4 mr-3" />
                        Se Déconnecter
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isScrolled
                        ? 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Se Connecter
                  </Link>
                  <Link
                    to="/register"
                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 ${
                      isScrolled
                        ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 shadow-lg'
                        : 'bg-white text-indigo-600 hover:bg-white/90 shadow-lg'
                    }`}
                  >
                    S'inscrire
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-4 pb-6 space-y-4 bg-white/95 backdrop-blur-md rounded-2xl mx-2 mt-2 shadow-2xl border border-gray-200/50">
              {/* Mobile Search */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Rechercher des produits..."
                  className="block w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white"
                />
              </div>
              
              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </div>
              
              {/* Mobile Authentication */}
              <div className="border-t border-gray-200 pt-4">
                {currentUser ? (
                  <div className="space-y-2">
                    <div className="px-4 py-2 text-sm text-gray-500 bg-gray-50 rounded-xl">
                      Bienvenue, {currentUser.displayName || 'Utilisateur'}
                    </div>
                    <Link
                      to="/my-account"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="h-5 w-5" />
                      <span>Mon Compte</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Se Déconnecter</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      className="block px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 text-center font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Se Connecter
                    </Link>
                    <Link
                      to="/register"
                      className="block bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 px-4 py-3 rounded-xl text-center font-bold transition-all duration-300 transform hover:scale-105"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      S'inscrire
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
