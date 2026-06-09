import { useState, useEffect } from 'react';
import { FaChevronUp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1, backgroundPosition: 'right center' }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          style={{ background: 'var(--gold-gradient)', backgroundSize: '200% auto' }}
          className="fixed bottom-8 right-8 z-40 w-14 h-14 text-primary rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(255,215,0,0.3)] hover:shadow-gold/50 transition-all duration-500"
          title="Back to Top"
        >
          <FaChevronUp size={22} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
