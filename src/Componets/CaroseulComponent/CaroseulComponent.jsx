import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const intervalRef = useRef(null);
  
  const items = [
    {
      id: 1,
      img:"/images/1.png"
    },
    {
      id: 2,
      img:"/images/2.png"
    },
    {
      id: 3,
      img: "/images/3.png"
    },
    {
      id: 4,
      img: "/images/4.png"
    }
  ];

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => (prevIndex === items.length - 1 ? 0 : prevIndex + 1));
    }
  };

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => (prevIndex === 0 ? items.length - 1 : prevIndex - 1));
    }
  };

  const goToSlide = (index) => {
    if (!isTransitioning && index !== currentIndex) {
      setIsTransitioning(true);
      setCurrentIndex(index);
    }
  };

  const toggleAutoPlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Handle transition state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500); // Match this with the CSS transition duration

    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        nextSlide();
      }, 2000);
    } else {
      clearInterval(intervalRef.current);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, isTransitioning, currentIndex]);

  // Pause auto-play when user interacts with controls
  const handleUserInteraction = (callback) => {
    return () => {
      // Temporarily pause the autoplay
      const wasPlaying = isPlaying;
      setIsPlaying(false);
      
      // Call the actual handler
      callback();
      
      // If it was playing before, resume after a delay
      if (wasPlaying) {
        setTimeout(() => {
          setIsPlaying(true);
        }, 5000); // Resume autoplay after 5 seconds of inactivity
      }
    };
  };

  return (
    <div className="relative flex  w-full mx-auto overflow-hidden rounded-lg shadow-lg bg-red-400">
      {/* Main carousel container */}
      <div className="relative h-52 lg:h-120 overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {items.map((item) => (
            <div 
              key={item.id} 
              className="flex-shrink-0 w-full h-full flex items-center justify-center"
            >
              <img 
                src={item.img} 
                alt={item.img}
                className="w-full h-full   object-fill"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Arrow navigation buttons */}
      <button 
        onClick={handleUserInteraction(prevSlide)}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full p-2 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      
      <button 
        onClick={handleUserInteraction(nextSlide)}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full p-2 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Play/Pause button */}
      <button
        onClick={toggleAutoPlay}
        className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 rounded-full p-2 backdrop-blur-sm"
        aria-label={isPlaying ? "Pause auto-play" : "Play auto-play"}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 text-white" />
        ) : (
          <Play className="w-4 h-4 text-white" />
        )}
      </button>

      {/* Bottom indicator dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={handleUserInteraction(() => goToSlide(index))}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}