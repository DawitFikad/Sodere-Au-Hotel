import { amenities } from '../../data/amenities';
import { motion } from 'framer-motion';
import { useTranslation } from '../../context/LanguageContext';

const AmenitiesPreview = () => {
  const { t } = useTranslation();

  return (
    <section className="section-container bg-accent">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2">
          <span className="text-gold-24k font-bold uppercase tracking-[0.3em] text-sm mb-6 block drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]">{t('home.amenities.subtitle')}</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 leading-tight">{t('home.amenities.heading')}</h2>
          <p className="text-slate-600 mb-12 text-lg font-light leading-relaxed">
            {t('home.amenities.desc')}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {amenities.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ x: 10 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-6 group cursor-default"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-gold-gradient group-hover:text-primary transition-all duration-300 shadow-xl group-hover:shadow-gold/30 rotate-3 group-hover:rotate-0 border border-gold/10 group-hover:border-gold/30">
                  <item.icon />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg group-hover:text-gold-24k transition-colors duration-300">{item.name}</h4>
                  <p className="text-sm text-slate-400 font-light">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="lg:w-1/2 relative">
          <div className="grid grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <img 
                src="/sodere kitchen .png" 
                alt="Hotel Service" 
                className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 border-4 border-gold/20"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img 
                src="/sodere food 5.png" 
                alt="Hotel Interior" 
                className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 border-4 border-gold/20"
              />
            </motion.div>
          </div>
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute -bottom-12 -left-12 bg-primary text-white p-12 rounded-3xl shadow-[0_30px_60px_rgba(30,41,59,0.3)] hidden md:block border-4 border-gold/30"
          >
            <p className="text-5xl font-bold mb-2 text-gold-shimmer">10+</p>
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-white/70">{t('home.amenities.years')}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesPreview;
