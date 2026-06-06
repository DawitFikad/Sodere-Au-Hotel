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
          <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            {t('amenities.header.heading')} <span className="text-gold">{t('amenities.header.highlight')}</span>
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "150px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-secondary mx-auto mb-8 shadow-lg"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-secondary uppercase tracking-[0.5em] font-bold text-sm drop-shadow-md"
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
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ y: -15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-accent p-12 rounded-3xl text-center shadow-xl hover:shadow-gold/20 transition-all duration-500 border-b-8 border-transparent hover:border-secondary group border border-slate-100"
            >
              <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-primary text-5xl mx-auto mb-10 shadow-xl group-hover:rotate-[360deg] transition-transform duration-700 ease-in-out group-hover:bg-secondary group-hover:text-primary">
                <item.icon />
              </div>
              <h3 className="text-3xl font-bold mb-6 group-hover:text-secondary transition-colors duration-300">{item.name}</h3>
              <p className="text-slate-600 leading-relaxed text-lg font-light">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Amenity - Restaurant */}
      <section className="section-container pt-0">
        <div className="bg-primary rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl border-8 border-accent">
          <div className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop" alt="Restaurant" className="w-full h-full object-cover" />
          </div>
          <div className="lg:w-1/2 p-16 lg:p-24 text-white">
            <span className="text-secondary font-bold uppercase tracking-[0.3em] mb-6 block text-sm">{t('amenities.featured.subtitle')}</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white">{t('amenities.featured.heading')}</h2>
            <p className="text-slate-300 mb-12 text-xl font-light leading-relaxed">
              {t('amenities.featured.desc')}
            </p>
            <button className="btn-secondary px-12 py-5 !text-primary">{t('amenities.featured.view_menu')}</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AmenitiesPage;
