import { rooms } from '../data/rooms';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from '../context/LanguageContext';
import WishlistButton from '../components/common/WishlistButton';
import { FaExchangeAlt } from 'react-icons/fa';

const Rooms = () => {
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
          <img src="/sodere interance view.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('rooms.header.heading')} <span className="text-gold-shimmer">{t('rooms.header.highlight')}</span>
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
            {t('rooms.header.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10"
          >
            <Link to="/rooms/compare" className="inline-flex items-center gap-3 bg-gold/10 text-gold-24k border border-gold/30 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-gold-gradient hover:text-primary-dark transition-all duration-300 shadow-lg">
              <FaExchangeAlt size={16} />
              {t('rooms.header.compare')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Rooms List */}
      <section className="section-container">
        <div className="space-y-32">
          {rooms.map((room, index) => {
            const roomName = t(`room_${room.id}_name`);
            const roomDesc = t(`room_${room.id}_desc`);
            const roomAmens = t(`room_${room.id}_amenities`);
            const amenitiesList = Array.isArray(roomAmens) ? roomAmens : room.amenities;
            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-20 items-center group`}
              >
                <div className="lg:w-1/2 w-full">
                  <div className="relative h-[300px] sm:h-[400px] lg:h-[600px] overflow-hidden rounded-3xl shadow-2xl border-8 border-accent">
                    <div className="absolute top-6 left-6 z-20">
                      <WishlistButton roomId={room.id} />
                    </div>
                    <motion.img 
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={room.image} 
                      alt={roomName}
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-500"></div>
                  </div>
                </div>
                <div className="lg:w-1/2 w-full space-y-10">
                  <div>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-gold-24k font-bold text-xl sm:text-3xl mb-4 block drop-shadow-sm"
                    >
                      ${room.price}<span className="text-sm font-light text-slate-400"> / {t('common.per_night')}</span>
                    </motion.span>
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 group-hover:text-gold-24k transition-colors duration-300">{roomName}</h3>
                    <p className="text-slate-600 text-lg leading-relaxed font-light">{roomDesc}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {amenitiesList.slice(0, 4).map((amenity, i) => (
                      <div key={i} className="flex items-center gap-4 text-slate-700">
                        <div className="w-2 h-2 rounded-full bg-gold-24k shadow-[0_0_8px_rgba(255,215,0,0.6)]"></div>
                        <span className="text-sm font-medium uppercase tracking-wider">{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link
                      to="/booking"
                      className="btn-primary inline-block"
                    >
                      {t('home.featured.view_details')}
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Rooms;
