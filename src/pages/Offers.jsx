import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaTag, FaCheckCircle, FaClock } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';
import { offers } from '../data/offers';

const Offers = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-24 bg-white">
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="/sodere night view 1.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('offers.header.heading')} <span className="text-gold-shimmer">{t('offers.header.highlight')}</span>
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
            {t('offers.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {offers.map((offer, index) => {
            const discount = Math.round((1 - offer.price / offer.originalPrice) * 100);
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="gold-card overflow-hidden group border-8 border-white"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                  <div className="absolute top-6 left-6 bg-white text-black px-6 py-3 rounded-full font-bold text-sm shadow-xl flex items-center gap-2 border-2 border-gold">
                    <FaTag size={12} />
                    {t(`offer_${offer.id}_badge`)}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-xs uppercase tracking-[0.3em] text-gold-shimmer font-bold">{t(`offer_${offer.id}_tagline`)}</span>
                    <h3 className="text-3xl font-bold text-white mt-2 drop-shadow-lg">{t(`offer_${offer.id}_title`)}</h3>
                  </div>
                </div>
                <div className="p-10">
                  <p className="text-slate-600 font-light leading-relaxed mb-8">{t(`offer_${offer.id}_desc`)}</p>

                  <div className="flex items-end gap-4 mb-8">
                    <div>
                      <p className="text-sm text-slate-400 font-medium line-through">${offer.originalPrice}</p>
                      <p className="text-4xl font-bold text-primary">${offer.price}</p>
                    </div>
                    <span className="bg-gold/10 text-gold-24k font-bold px-4 py-2 rounded-full text-sm mb-2 border border-gold/20">{t('offers.save')} {discount}%</span>
                  </div>

                  <div className="mb-8">
                    <p className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">{t('offers.includes')}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(() => {
                        const translatedIncludes = t(`offer_${offer.id}_includes`);
                        const includesList = Array.isArray(translatedIncludes) ? translatedIncludes : offer.includes;
                        return includesList.map((item) => (
                          <div key={item} className="flex items-center gap-3 text-slate-600">
                            <FaCheckCircle className="text-gold-24k flex-shrink-0" size={14} />
                            <span className="font-medium text-sm">{item}</span>
                          </div>
                        ));
                      })()}
                    </div>
                  </div>

                  <Link to="/booking" className="block w-full text-center bg-white hover:bg-gold-gradient border-2 border-gold/30 text-gold-24k hover:text-primary font-bold px-8 py-4 rounded-xl transition-all duration-300 uppercase tracking-widest text-sm shadow-xl hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]">
                    {t('offers.book')}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Offers;
