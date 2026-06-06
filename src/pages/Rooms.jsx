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
            {t('rooms.header.heading')} <span className="text-gold">{t('rooms.header.highlight')}</span>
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
            {t('rooms.header.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10"
          >
            <Link to="/rooms/compare" className="inline-flex items-center gap-3 bg-secondary/10 text-secondary border border-secondary/30 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-secondary hover:text-primary-dark transition-all duration-300 shadow-lg">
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
                      className="text-secondary font-bold text-xl sm:text-3xl mb-4 block"
                    >
                      {t('common.from')} ${room.price} / {t('common.per_night').replace('/', '')}
                    </motion.span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 group-hover:text-secondary transition-colors duration-300">{roomName}</h2>
                    <p className="text-slate-600 text-xl leading-relaxed font-light">{roomDesc}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold mb-8 uppercase tracking-[0.3em] text-sm text-primary">{t('rooms.section.amenities_title')}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-10">
                      {amenitiesList.map((amenity, i) => (
                        <motion.div 
                          key={amenity}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="flex items-center space-x-4 text-slate-600"
                        >
                          <div className="w-2 h-2 bg-secondary rounded-full shadow-sm"></div>
                          <span className="font-medium text-lg">{amenity}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <Link to="/booking" className="btn-primary px-16 py-6 text-xl font-bold inline-block shadow-2xl hover:shadow-gold/40 transition-all duration-300 !rounded-2xl">
                    {t('rooms.section.book')}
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

export default Rooms;
