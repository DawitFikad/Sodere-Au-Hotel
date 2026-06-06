import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../context/LanguageContext';
import bg from '../../assets/bg22.png';

const Hero = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const echoVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8 
      }
    }
  };

  const dropVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8
      }
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src={bg}
          alt="Sodere Hotel AU Exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="absolute bottom-0 left-0 w-full z-20 bg-black/30 border-t border-white/10"
      >
        <motion.div
          variants={echoVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 max-w-7xl mx-auto px-8 py-8"
        >
          <Link to="/rooms" className="border-2 border-white/40 text-white px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl rounded-2xl transition-all duration-300 w-full sm:w-auto hover:border-gold hover:text-gold hover:scale-105 font-bold">
            {t('hero.explore_rooms')}
          </Link>
          <Link to="/booking" className="bg-gold hover:bg-gold-light text-primary-dark px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl rounded-2xl transition-all duration-300 w-full sm:w-auto hover:scale-105 font-bold shadow-lg shadow-gold/30">
            {t('hero.book_your_stay')}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
