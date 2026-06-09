import { amenities } from '../data/amenities';
import { motion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';

const AmenitiesPage = () => {
  const { t } = useTranslation();

  return (
    <div className="pt-24 bg-white">
      {/* Header */}
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="/building in night.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('amenities.header.heading')} <span className="text-gold-shimmer">{t('amenities.header.highlight')}</span>
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "150px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1.5 bg-gold-gradient mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.5)]"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-gold-24k uppercase tracking-[0.5em] font-bold text-sm drop-shadow-md"
          >
            {t('amenities.header.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateY: 90, y: 50 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              whileHover={{ y: -20, scale: 1.03 }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
              viewport={{ once: true }}
              className="gold-card p-12 text-center group transition-all duration-500 border-b-8 border-transparent hover:border-gold-24k hover:shadow-[0_30px_60px_rgba(255,215,0,0.15)]"
            >
              <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-primary text-5xl mx-auto mb-10 shadow-xl group-hover:rotate-[360deg] group-hover:scale-110 transition-all duration-700 ease-in-out group-hover:bg-gold-gradient group-hover:text-primary group-hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] border border-gold/10">
                <item.icon />
              </div>
              <h3 className="text-3xl font-bold mb-6 group-hover:text-gold-24k group-hover:drop-shadow-[0_0_10px_rgba(255,215,0,0.3)] transition-all duration-300">{item.name}</h3>
              <p className="text-slate-600 leading-relaxed text-lg font-light group-hover:text-slate-800 transition-colors duration-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Amenity - Restaurant */}
      <section className="section-container pt-0">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl border-8 border-gold/10"
        >
          <div className="lg:w-1/2 relative group">
            <img src="/sodere live barbique making food.png" alt="Restaurant" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gold-gradient/10 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
          <div className="lg:w-1/2 p-16 lg:p-24 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-gradient opacity-10 blur-3xl rounded-full"></div>
            <span className="text-gold-24k font-bold uppercase tracking-[0.3em] mb-6 block text-sm drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">{t('amenities.featured.subtitle')}</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white">{t('amenities.featured.heading')}</h2>
            <p className="text-slate-300 mb-12 text-xl font-light leading-relaxed">
              {t('amenities.featured.desc')}
            </p>
            <button className="btn-primary !text-primary px-12 py-5 shadow-2xl shadow-gold/20">{t('amenities.featured.view_menu')}</button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AmenitiesPage;
