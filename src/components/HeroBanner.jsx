import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const HeroBanner = ({ banner }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Safety check for banner data
  if (!banner || !banner.backgroundImages || banner.backgroundImages.length === 0) {
    return (
      <section className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-600 mb-4">Loading...</h1>
          <p className="text-gray-500">Please wait while we load the content.</p>
        </div>
      </section>
    );
  }

  // Auto-play functionality
  useEffect(() => {
    setProgress(0);
    const timer = setInterval(() => {
      const next = (currentSlide + 1) % banner.backgroundImages.length;
      changeSlide(next);
    }, 5000);

    return () => clearInterval(timer);
  }, [banner.backgroundImages.length, currentSlide]);


  // Progress bar animation
  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(progressTimer);
  }, [currentSlide]);

  const changeSlide = (newSlide) => {
    setCurrentSlide(newSlide);
    setProgress(0);
  };

  const nextSlide = () => {
    const next = (currentSlide + 1) % banner.backgroundImages.length;
    changeSlide(next);
  };

  const prevSlide = () => {
    const next = (currentSlide - 1 + banner.backgroundImages.length) % banner.backgroundImages.length;
    changeSlide(next);
  };

  return (
    <section 
      className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden"
    >
      {/* Background Images Slider */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{ 
          backgroundImage: `url(${banner.backgroundImages[currentSlide]})`,
          backgroundColor: '#f3f4f6'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          prevSlide();
        }}
        className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-50 p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all duration-300 group border border-white/30 hover:border-white/50 cursor-pointer"
        style={{ pointerEvents: 'auto' }}
      >
        <ChevronLeft className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-200" />
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          nextSlide();
        }}
        className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-50 p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all duration-300 group border border-white/30 hover:border-white/50 cursor-pointer"
        style={{ pointerEvents: 'auto' }}
      >
        <ChevronRight className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-200" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex space-x-3">
        {banner.backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              changeSlide(index);
            }}
            className={`relative w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentSlide ? 'bg-white shadow-lg' : 'bg-white/50 hover:bg-white/70'
            }`}
            style={{ pointerEvents: 'auto' }}
          >
            {index === currentSlide && (
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full overflow-hidden"
                style={{ width: `${progress}%` }}
              />
            )}
          </button>
        ))}
      </div>


      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-400 bg-clip-text text-transparent drop-shadow-2xl">
                {banner.title}
              </span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="mb-6"
            >
              <p className="text-2xl md:text-3xl lg:text-4xl text-white mb-4 leading-relaxed font-bold drop-shadow-lg">
                {banner.subtitle}
              </p>
              {banner.subtitle2 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                  className="text-xl md:text-2xl lg:text-3xl text-yellow-200 font-semibold drop-shadow-lg"
                >
                  {banner.subtitle2}
                </motion.p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pointer-events-auto justify-center"
            >
              <Link
                to={banner.ctaLink}
                className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 group shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                <span className="text-lg">{banner.ctaText}</span>
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-10 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 group border border-white/20 hover:border-white/40 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                <Mail className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-lg">Contact Us</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroBanner;