import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../context/LanguageContext';
import heroBg from '../../assets/bg444.png';

const Hero = () => {
  const { t } = useTranslation();

  const sweepAnimation = {
    initial: { x: '-100%' },
    animate: { 
      x: '100%',
      transition: { 
        duration: 8, // Very slow move
        repeat: Infinity, 
        ease: "linear",
        repeatDelay: 1
      }
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Clear Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Sodere Hotel AU Exterior"
          className="w-full h-full object-cover"
        />
        {/* Subtle Golden Sweep directly on the image */}
        <motion.div 
          {...sweepAnimation}
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 215, 0, 0.2) 50%, transparent 100%)',
            width: '200%',
          }}
        />
        {/* Very light overlay to keep text readable but image clear */}
        <div className="absolute inset-0 bg-black/10 z-0"></div>
      </div>

      {/* Restored Buttons */}
      <div className="absolute bottom-20 left-0 w-full z-20">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 max-w-7xl mx-auto px-8">
          <Link 
            to="/rooms" 
            className="border-2 border-white/60 text-white px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl rounded-2xl transition-all duration-300 w-full sm:w-auto hover:border-gold hover:text-gold hover:scale-105 font-bold backdrop-blur-sm shadow-xl"
          >
            {t('hero.explore_rooms')}
          </Link>
          <Link 
            to="/booking" 
            className="btn-primary text-primary-dark px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl rounded-2xl transition-all duration-300 w-full sm:w-auto hover:scale-105 font-bold shadow-2xl shadow-gold/40"
          >
            {t('hero.book_your_stay')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
