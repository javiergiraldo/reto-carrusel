import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  'src/assets/image01.jpg',
  'src/assets/image02.jpg',
  'src/assets/image03.jpg',
];

export default function EnhancedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Setup autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-950 to-indigo-900 p-8 rounded-xl shadow-2xl max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-white text-center">Galería de Imágenes</h2>
      
      <div className="relative overflow-hidden rounded-lg">
        {/* Overlay for image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />
        
        {/* Image container */}
        <div className="relative h-96 overflow-hidden rounded-lg">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img 
                src={img} 
                alt={`Slide ${idx + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        
        {/* Navigation buttons - Asegurando que estén por encima del overlay */}
        <button 
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-2 z-20 transition-all duration-300 hover:scale-110"
          onClick={prevImage}
          aria-label="Anterior imagen"
          type="button"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button 
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-2 z-20 transition-all duration-300 hover:scale-110"
          onClick={nextImage}
          aria-label="Siguiente imagen"
          type="button"
        >
          <ChevronRight size={24} />
        </button>
        
        {/* Image count indicator */}
        <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm z-20">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
      
      {/* Indicators */}
      <div className="flex justify-center mt-4 gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-white scale-110' : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Ir a imagen ${idx + 1}`}
            type="button"
          />
        ))}
      </div>
      
      {/* Control buttons */}
      <div className="flex justify-center mt-6 gap-4">
        <button 
          className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
          onClick={prevImage}
          type="button"
        >
          <ChevronLeft size={18} />
          Anterior
        </button>
        <button 
          className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
          onClick={nextImage}
          type="button"
        >
          Siguiente
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}