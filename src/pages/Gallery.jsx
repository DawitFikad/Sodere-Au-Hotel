import { motion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';

const Gallery = () => {
  const { t } = useTranslation();

  const images = [
    { url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop', category: 'Exterior' },
    { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop', category: 'Lobby' },
    { url: 'https://images.unsplash.com/photo-1551882547-ff43c63efe81?q=80&w=1000&auto=format&fit=crop', category: 'Service' },
    { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop', category: 'Suites' },
    { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop', category: 'Rooms' },
    { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop', category: 'Pool' },
    { url: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1000&auto=format&fit=crop', category: 'Spa' },
    { url: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?q=80&w=1000&auto=format&fit=crop', category: 'Bar' },
    { url: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=1000&auto=format&fit=crop', category: 'Dining' },
    { url: 'https://images.unsplash.com/photo-1578683010236-d716f9759678?q=80&w=1000&auto=format&fit=crop', category: 'Interior' },
    { url: 'https://images.unsplash.com/photo-1551632432-c7d419a0a4fb?q=80&w=1000&auto=format&fit=crop', category: 'Bathroom' },
    { url: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1000&auto=format&fit=crop', category: 'Food' },
    { url: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?q=80&w=1000&auto=format&fit=crop', category: 'Suites' },
    { url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1000&auto=format&fit=crop', category: 'Balcony' },
    { url: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?q=80&w=1000&auto=format&fit=crop', category: 'Lounge' },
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
          <img src="https://images.unsplash.com/photo-1551882547-ff43c63efe81?q=80&w=1000&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            <span className="text-gold">{t('gallery.header.heading')}</span>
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
              className="relative aspect-square overflow-hidden rounded-[2rem] shadow-xl cursor-pointer group border-8 border-accent"
            >
              <img 
                src={img.url} 
                alt={`Gallery ${img.category}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center backdrop-blur-[2px]">
                <span className="text-white text-xs uppercase tracking-[0.3em] font-bold mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  {img.category}
                </span>
                <motion.span 
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  className="text-primary bg-secondary px-10 py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-sm shadow-2xl"
                >
                  {t('gallery.view_space')}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
