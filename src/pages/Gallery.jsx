import { motion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';

const Gallery = () => {
  const { t } = useTranslation();

  const images = [
    { url: '/building in day .png', category: 'Exterior' },
    { url: '/building in night.png', category: 'Exterior' },
    { url: '/night view sodere 2.png', category: 'Exterior' },
    { url: '/sodere food 1.png', category: 'Food' },
    { url: '/sodere food 2.png', category: 'Food' },
    { url: '/sodere food 3.png', category: 'Food' },
    { url: '/sodere food 4.png', category: 'Food' },
    { url: '/sodere food 5.png', category: 'Food' },
    { url: '/sodere interance view.png', category: 'Lobby' },
    { url: '/sodere kitchen .png', category: 'Dining' },
    { url: '/sodere live barbique making food.png', category: 'Dining' },
    { url: '/sodere night view 1.png', category: 'Exterior' },
    { url: '/sodere view 1.png', category: 'Suites' },
    { url: '/sodere view 2.png', category: 'Rooms' },
    { url: '/sodere view 3.png', category: 'Interior' },
    { url: '/sodere view 4.png', category: 'Balcony' },
  ];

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
          <img src="/building in day .png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            <span className="text-gold-shimmer">{t('gallery.header.heading')}</span>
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
            {t('gallery.header.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-[2rem] shadow-xl cursor-pointer group border-8 border-gold/10 hover:border-gold/30 transition-all duration-500"
            >
              <img 
                src={img.url} 
                alt={`Gallery ${img.category}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
