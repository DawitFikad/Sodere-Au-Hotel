import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';
import { faqs } from '../data/faq';

const FAQ = () => {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="pt-24 bg-white">
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="/sodere view 2.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('faq.header.heading')} <span className="text-gold-shimmer">{t('faq.header.highlight')}</span>
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1.5 bg-gold-gradient mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.5)]"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-gold-24k uppercase tracking-[0.5em] font-bold text-sm drop-shadow-md"
          >
            {t('faq.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center text-primary text-4xl mx-auto mb-8 shadow-xl border border-gold/10">
              <FaQuestionCircle className="text-gold-24k" />
            </div>
            <p className="text-slate-600 text-lg font-light max-w-2xl mx-auto">
              {t('faq.contact_text')} <a href="/contact" className="text-gold-24k font-semibold hover:text-gold-shimmer hover:underline transition-colors">{t('faq.contact_link')}</a> {t('faq.directly')}
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="gold-card overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full flex items-center justify-between p-8 text-left transition-colors hover:bg-gold/5"
                >
                  <span className="text-lg sm:text-xl font-bold text-primary pr-4 group-hover:text-gold-shimmer transition-colors">{t(`faq_${faq.id}_q`)}</span>
                  <motion.div
                    animate={{ rotate: openId === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gold-24k shadow-lg flex-shrink-0 border border-gold/10"
                  >
                    <FaChevronDown size={16} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 pt-2 border-t border-slate-200">
                        <p className="text-slate-600 font-light leading-relaxed text-lg">{t(`faq_${faq.id}_a`)}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
