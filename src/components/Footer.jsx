import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, CreditCard, Shield, Lock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">I</span>
              </div>
              <span className="text-xl font-bold">Des Ailes Pour Tous</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Des Mystery Boxes inspirées du sport et de l'automobile : t-shirts premium, 
              surprises exclusives et chances de gagner des lots exceptionnels. Chaque achat
              soutient notre mission solidaire.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-400 text-sm">desailespourtous34@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-400 text-sm">+33 7 61 33 45 59</span>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Notre Adresse</h3>
            <div className="w-full h-32 rounded-lg overflow-hidden border border-gray-700">
              <iframe
                src="https://maps.google.com/maps?q=2+Rue+Christophe+Colomb+34470+PEROLS+France&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation Des Ailes Pour Tous - 2 Rue Christophe Colomb, 34470 PEROLS"
              ></iframe>
            </div>
          </div>

          {/* Payment Security */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Paiement Sécurisé</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-gray-400 text-sm">Paiement 100% sécurisé</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-green-400" />
                <span className="text-gray-400 text-sm">Données protégées SSL</span>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-green-400" />
                <span className="text-gray-400 text-sm">Cartes acceptées</span>
              </div>
              {/* Payment method icons */}
              <div className="flex space-x-2 mt-3">
                <div className="bg-white rounded px-2 py-1 text-xs font-bold text-gray-800">VISA</div>
                <div className="bg-white rounded px-2 py-1 text-xs font-bold text-gray-800">MC</div>
                <div className="bg-white rounded px-2 py-1 text-xs font-bold text-gray-800">PAYPAL</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Des Ailes Pour Tous. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
