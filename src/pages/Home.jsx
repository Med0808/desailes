import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Crown, Award, Ticket, Users, ArrowRight, Sparkles, Shield, Truck,
  CheckCircle, Gift, Trophy, Heart, ChevronLeft, ChevronRight
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Banner slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const bannerImages = ['/FERRARI430.jpg', '/123 (2).jfif'];

  useEffect(() => {
    const updateCountdown = () => {
      // Set target date to December 23, 2025 at midnight (local time)
      const targetDate = new Date(2025, 11, 23, 0, 0, 0, 0).getTime(); // Month is 0-indexed, so 11 = December
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    // Update immediately
    updateCountdown();

    // Then update every second
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-slide banner
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(slideTimer);
  }, [bannerImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  };

  const handleParticipate = () => {
    navigate('/products');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Concours */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge - Above Banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-6 py-3 mb-8 bg-white rounded-full shadow-lg border-2 border-blue-600/20 hover:border-blue-600/40 transition-all duration-300"
            >
              <Crown className="h-5 w-5 text-blue-600" />
              <span className="text-blue-600 font-bold text-sm md:text-base tracking-wide uppercase">
                Concours Exceptionnel
              </span>
            </motion.div>

            {/* Modern Ferrari Banner with Text Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-6xl mx-auto mb-10"
            >
              {/* Banner Container with Overlay */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[250px] md:h-[300px] lg:h-[350px]">
                {/* Slider Images */}
                {bannerImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Ferrari Banner ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                
                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 transition-all duration-300"
                >
                  <ChevronLeft className="h-6 w-6 text-white" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 transition-all duration-300"
                >
                  <ChevronRight className="h-6 w-6 text-white" />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                  {bannerImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"></div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12 pointer-events-none">
                  {/* Main Title */}
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight text-center drop-shadow-2xl"
                    style={{
                      textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 40px rgba(255,255,255,0.1)'
                    }}
                  >
                    GAGNEZ DES FERRARIS
                  </motion.h1>

                  {/* Subtitle */}
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="text-base md:text-xl lg:text-2xl text-white font-semibold max-w-4xl mx-auto text-center leading-relaxed drop-shadow-lg"
                    style={{
                      textShadow: '0 2px 10px rgba(0,0,0,0.7)'
                    }}
                    >
                      Achetez des t-shirts "Des Ailes pour tous" et participez au tirage au sort pour gagner des voitures de luxe !
                    </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Modern Countdown Timer with CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              {/* Countdown Display */}
              <div className="grid grid-cols-4 gap-2 mb-5">
                {/* Days */}
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="relative bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-lg p-3 text-white text-center shadow-md"
                >
                  <div className="absolute inset-0 bg-white/10 rounded-lg backdrop-blur-sm"></div>
                  <div className="relative">
                    <div className="text-2xl font-black mb-1 bg-clip-text text-transparent bg-gradient-to-br from-white to-blue-100">
                      {timeLeft.days.toString().padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-wide font-semibold text-blue-100">Jours</div>
                  </div>
                </motion.div>

                {/* Hours */}
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="relative bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-lg p-3 text-white text-center shadow-md"
                >
                  <div className="absolute inset-0 bg-white/10 rounded-lg backdrop-blur-sm"></div>
                  <div className="relative">
                    <div className="text-2xl font-black mb-1 bg-clip-text text-transparent bg-gradient-to-br from-white to-blue-100">
                      {timeLeft.hours.toString().padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-wide font-semibold text-blue-100">Heures</div>
                  </div>
                </motion.div>

                {/* Minutes */}
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="relative bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-lg p-3 text-white text-center shadow-md"
                >
                  <div className="absolute inset-0 bg-white/10 rounded-lg backdrop-blur-sm"></div>
                  <div className="relative">
                    <div className="text-2xl font-black mb-1 bg-clip-text text-transparent bg-gradient-to-br from-white to-blue-100">
                      {timeLeft.minutes.toString().padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-wide font-semibold text-blue-100">Min</div>
                  </div>
                </motion.div>

                {/* Seconds */}
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="relative bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-lg p-3 text-white text-center shadow-md"
                >
                  <div className="absolute inset-0 bg-white/10 rounded-lg backdrop-blur-sm"></div>
                  <div className="relative">
                    <div className="text-2xl font-black mb-1 bg-clip-text text-transparent bg-gradient-to-br from-white to-blue-100">
                      {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                    <div className="text-[10px] uppercase tracking-wide font-semibold text-blue-100">Sec</div>
                </div>
                </motion.div>
                </div>

              {/* Separator */}
              <div className="flex items-center justify-center mb-4">
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent w-3/4 mx-auto"></div>
              </div>
              
              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 12px 24px rgba(28, 28, 135, 0.25)" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleParticipate}
                className="w-full bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] hover:from-[#2D2D9A] hover:to-[#1C1C87] text-white font-semibold text-base px-6 py-3 rounded-lg shadow-md transition-all duration-300 flex items-center justify-center space-x-2 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <Ticket className="h-4 w-4 relative z-10" />
                <span className="relative z-10">PARTICIPER MAINTENANT</span>
                <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* End date with icon */}
              <div className="flex items-center justify-center mt-4 space-x-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                <p className="text-gray-600 text-xs font-medium">
                  Fin du concours : <span className="font-bold text-[#1C1C87]">23 Décembre 2025 à minuit</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* How It Works Section */}
      <section className="relative bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A]">
        {/* Top Wave Border */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-12 md:h-16" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 C150,60 350,0 600,40 C850,80 1050,20 1200,60 L1200,0 L0,0 Z" className="fill-slate-50"></path>
          </svg>
        </div>

        <div className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl text-white font-semibold max-w-2xl mx-auto drop-shadow-lg"
              >
              Procurez-vous nos produits exclusifs pour obtenir vos codes de participation
              </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white text-xl font-black">1</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Achat requis</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Sélectionnez et achetez un de nos produits exclusifs pour obtenir votre code de participation
              </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white text-xl font-black">2</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Recevez votre code</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Un code unique vous sera automatiquement envoyé après confirmation de votre achat
              </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white text-xl font-black">3</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Participez au tirage</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Plus de codes = plus de chances de gagner une Ferrari de collection !
              </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Wave Border */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
          <svg className="relative block w-full h-12 md:h-16" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 C150,60 350,0 600,40 C850,80 1050,20 1200,60 L1200,0 L0,0 Z" className="fill-blue-50"></path>
          </svg>
        </div>
      </section>




      {/* Company About Section - DES AILES POUR TOUS */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full mb-6 backdrop-blur-sm border border-blue-200/50">
              <Users className="h-4 w-4 mr-2 text-blue-600" />
              <span className="text-sm font-semibold text-blue-800">Association Caritative à But Non Lucratif</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 mb-6 leading-tight">
              DES AILES POUR TOUS
            </h2>
            
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="h-1 w-16 bg-gradient-to-r from-transparent to-blue-400 rounded-full"></div>
              <div className="h-1.5 w-24 bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600 rounded-full"></div>
              <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-transparent rounded-full"></div>
                </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-16"
          >
            <p className="text-xl md:text-2xl text-gray-700 text-center leading-relaxed font-medium">
                  L'association caritative à but non lucratif "Des Ailes Pour Tous" œuvre avec détermination pour offrir un avenir professionnel serein aux jeunes, particulièrement ceux issus de milieux modestes ou fragiles.
                </p>
          </motion.div>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-blue-100"
            >
              <div className="relative h-56 overflow-hidden">
                          <img
                            src="/Notremission.jpeg"
                            alt="Notre Mission"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-600/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/95 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
                    <Shield className="h-6 w-6 text-blue-600" />
                            </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">Notre Mission</h3>
                          </div>
                        </div>
              <div className="p-8 bg-gradient-to-br from-white to-blue-50/30">
                <p className="text-gray-700 leading-relaxed text-base">
                          Dans un monde où les inégalités freinent trop souvent les talents, nous voulons ouvrir les portes de secteurs passionnants à ceux qui en sont parfois exclus pour des raisons économiques car nous croyons fermement que l'accès à la formation et à l'emploi ne devrait jamais dépendre des ressources financières.
                        </p>
                      </div>
              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-bl-full"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-indigo-100"
            >
              <div className="relative h-56 overflow-hidden">
                          <img
                            src="/notrevision.jpeg"
                            alt="Notre Vision"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-indigo-600/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/95 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
                    <Sparkles className="h-6 w-6 text-indigo-600" />
                            </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">Notre Vision</h3>
                          </div>
                        </div>
              <div className="p-8 bg-gradient-to-br from-white to-indigo-50/30">
                <p className="text-gray-700 leading-relaxed text-base">
                          Au-delà de l'insertion professionnelle, nous voulons aussi offrir des moments de bonheur et de découverte à travers des expériences uniques.
                        </p>
                      </div>
              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-400/10 to-transparent rounded-bl-full"></div>
            </motion.div>
                  </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-t-4 border-blue-500"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-5 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Award className="h-8 w-8 text-white" />
                      </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                  Rendre Accessible la Formation
                </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Accompagner des jeunes dans leur orientation et leur formation afin de leur garantir un accès aux métiers porteurs des secteurs de l'aéronautique et du yachting.
              </p>
            </div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-blue-100/50 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-t-4 border-indigo-500"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-indigo-600 to-indigo-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-2xl flex items-center justify-center mb-5 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Truck className="h-8 w-8 text-white" />
                      </div>
                <h3 className="text-xl font-bold text-indigo-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  Accompagner la Mobilité
                </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Faciliter la mobilité professionnelle par des dispositifs concrets : mise à disposition de véhicules, partenariats locaux, aides financières ciblées.
              </p>
            </div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-indigo-100/50 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-t-4 border-sky-500"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 via-sky-600 to-sky-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl flex items-center justify-center mb-5 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Gift className="h-8 w-8 text-white" />
                      </div>
                <h3 className="text-xl font-bold text-sky-900 mb-4 group-hover:text-sky-600 transition-colors">
                  Offrir un Peu de Bonheur
                </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Apporter un instant de bonheur à des enfants en situation de handicap ou issus de milieux défavorisés en leur faisant découvrir la magie du vol et de la navigation.
              </p>
            </div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-sky-100/50 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          </div>

          {/* Notre Approche */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/30 rounded-3xl p-10 shadow-xl mb-16 border-2 border-blue-200/50 overflow-hidden"
          >
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-indigo-400/10 to-transparent rounded-full blur-2xl"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="flex-1">
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg transform hover:rotate-12 transition-transform duration-500">
                    <Trophy className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                    Notre Approche
                  </h3>
                          </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Nous agissons à deux niveaux : en préparant les jeunes à intégrer des secteurs professionnels prometteurs et en éliminant les barrières pratiques qui pourraient freiner leur élan. Notre ambition est de rendre chaque parcours possible, chaque rêve accessible, et chaque compétence utile au service de leur réussite.
                        </p>
                      </div>
              <div className="flex-shrink-0">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                        <img
                          src="/notreapproch.jpeg"
                          alt="Notre Approche"
                    className="relative w-48 h-48 object-cover rounded-2xl shadow-2xl border-4 border-white transform group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    </div>
                </div>
          </motion.div>

                {/* Donation Call to Action */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 text-center overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-600 to-blue-700 shadow-2xl"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-6">
                <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                  Soutenez Notre Action
                </h3>
              </div>
              
              <p className="text-lg md:text-xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Les investissements nécessaires à nos missions sont importants. Vous pouvez soutenir notre action caritative en faisant un don.
            </p>
              
                      <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/donation')}
                className="bg-white text-blue-700 font-bold text-lg px-12 py-5 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 inline-flex items-center space-x-3 mb-6 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <Heart className="h-6 w-6 relative z-10 group-hover:animate-pulse" />
                <span className="relative z-10">FAIRE UN DON</span>
                <ArrowRight className="h-6 w-6 relative z-10 group-hover:translate-x-2 transition-transform" />
                      </motion.button>
              
              <div className="flex items-center justify-center space-x-3 text-white/90 text-sm">
                <CheckCircle className="h-4 w-4" />
                <span>Paiement sécurisé</span>
                <span className="text-white/50">•</span>
                <span>Association reconnue d'intérêt général</span>
              </div>
          </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center space-x-4 px-8 py-4 bg-white rounded-2xl shadow-lg border-2 border-blue-200/50">
              <CheckCircle className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Engagement • Solidarité • Égalité des chances
              </span>
              <CheckCircle className="h-6 w-6 text-indigo-600" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Call to Action Banner */}
      <section className="py-16 bg-gradient-to-br from-[#1C1C87] to-[#2D2D9A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              TOUS ENSEMBLE, DONNONS DES AILES À NOTRE JEUNESSE
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Rejoignez notre mission et participez à un avenir meilleur pour les jeunes
          </p>
        </div>
      </section>

    </div>
  );
};

export default Home;
