import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const ModernSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      image: '/Modifiée 1.jpg',
      title: 'Collection Modifiée 1',
      description: 'Découvrez notre première collection exclusive'
    },
    {
      id: 2,
      image: '/Modifiée 4.jpg',
      title: 'Collection Modifiée 4',
      description: 'L\'élégance et le style réunis'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Main Slider Container */}
      <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800">
        {/* Slides Container */}
        <div className="relative h-[500px] md:h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="relative w-full h-full">
                {/* Background Image */}
                <div className="absolute inset-0 group">
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  {/* Quality Enhancement Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  {/* Blur Enhancement on Hover */}
                  <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                </div>

                {/* Centered Modern Text */}
                <div className="relative z-10 h-full flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center"
                  >
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20 shadow-2xl">
                      <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight tracking-wide">
                        {slides[currentSlide].title}
                      </h2>
                      <div className="w-24 h-1 bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A] mx-auto mb-6"></div>
                      <p className="text-lg md:text-xl text-white/90 font-medium">
                        {slides[currentSlide].description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
        >
          <ChevronLeft className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
        >
          <ChevronRight className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlayPause}
          className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 group-hover:scale-110 transition-transform" />
          ) : (
            <Play className="h-5 w-5 group-hover:scale-110 transition-transform" />
          )}
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-white scale-125 shadow-lg'
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-white/20 w-full">
          <motion.div
            className="h-full bg-gradient-to-r from-[#1C1C87] to-[#2D2D9A]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
            key={currentSlide}
          />
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="mt-6 flex justify-center space-x-4">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            className={`relative overflow-hidden rounded-xl transition-all duration-300 ${
              index === currentSlide
                ? 'ring-4 ring-[#1C1C87] scale-105 shadow-lg'
                : 'hover:scale-105 shadow-md'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-20 h-16 object-cover"
            />
            {index === currentSlide && (
              <div className="absolute inset-0 bg-[#1C1C87]/20 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModernSlider;
