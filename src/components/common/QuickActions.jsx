import { useState } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaComments } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../../context/LanguageContext';

const QuickActions = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const phoneNumber = '0900063089';
  const whatsappNumber = '251900063089';

  return (
    <div className="fixed bottom-8 left-8 z-50 flex flex-col-reverse items-start space-y-reverse space-y-4">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.3)] z-50 relative overflow-hidden group border-2 border-gold/40 hover:shadow-[0_0_35px_rgba(255,215,0,0.7)] hover:border-gold/70 transition-all duration-300"
      >
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}>
          <FaComments size={28} />
        </div>
        <div className={`absolute transition-transform duration-300 ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
          <span className="text-2xl font-bold">×</span>
        </div>
        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col space-y-4 mb-4"
          >
            <motion.a
              whileHover={{ scale: 1.1, x: 10 }}
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 bg-white p-3 rounded-xl shadow-xl group border border-slate-100"
            >
              <div className="w-12 h-12 bg-[#25D366] text-white rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-[#25D366]/30 transition-all">
                <FaWhatsapp size={24} />
              </div>
              <div className="pr-4">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{t('quick_actions.whatsapp')}</p>
                <p className="text-primary font-bold">{t('quick_actions.chat')}</p>
              </div>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, x: 10 }}
              href={`tel:${phoneNumber}`}
              className="flex items-center space-x-3 bg-white p-3 rounded-xl shadow-xl group border border-slate-100"
            >
              <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-gold/30 transition-all">
                <FaPhoneAlt size={20} />
              </div>
              <div className="pr-4">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{t('quick_actions.phone')}</p>
                <p className="text-primary font-bold">{t('quick_actions.call')}</p>
              </div>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuickActions;
