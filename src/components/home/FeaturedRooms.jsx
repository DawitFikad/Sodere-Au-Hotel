import { rooms } from '../../data/rooms';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../context/LanguageContext';
import WishlistButton from '../common/WishlistButton';

const FeaturedRooms = () => {
  const { t } = useTranslation();

  return (
    <section className="section-container bg-white">
      <div className="text-center mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{t('home.featured.heading')} <span className="text-gold">{t('home.featured.highlight')}</span></h2>
        <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          {t('home.featured.desc')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {rooms.map((room, index) => {
          const roomName = t(`room_${room.id}_name`);
          const roomDesc = t(`room_${room.id}_desc`);
          const roomAmens = t(`room_${room.id}_amenities`);
          const amenitiesList = Array.isArray(roomAmens) ? roomAmens : room.amenities;
          return (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -15 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-accent rounded-3xl overflow-hidden shadow-xl group hover:shadow-gold/20 transition-all duration-500 border border-slate-100"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={room.image}
                  alt={roomName}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-500"></div>
                <div className="absolute top-6 left-6 z-10">
                  <WishlistButton roomId={room.id} />
                </div>
                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute top-6 right-6 bg-secondary text-primary px-6 py-2 rounded-full font-bold shadow-lg"
                >
                  ${room.price}{t('common.per_night')}
                </motion.div>
              </div>
              <div className="p-10">
                <h3 className="text-3xl font-bold mb-4 group-hover:text-secondary transition-colors duration-300">{roomName}</h3>
                <p className="text-slate-600 mb-8 line-clamp-2 leading-relaxed font-light">{roomDesc}</p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {amenitiesList.slice(0, 3).map((amenity) => (
                    <span key={amenity} className="text-[10px] bg-white text-primary border border-slate-100 px-4 py-2 rounded-full font-bold uppercase tracking-[0.1em]">
                      {amenity}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/rooms`}
                  className="relative overflow-hidden group/btn block text-center border-2 border-primary text-primary py-4 rounded-xl font-bold transition-all duration-300"
                >
                  <span className="relative z-10 group-hover/btn:text-white transition-colors duration-300">{t('home.featured.view_details')}</span>
                  <div className="absolute inset-0 bg-gold translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="text-center mt-16">
        <Link to="/rooms" className="btn-primary inline-block">
          {t('home.featured.view_all')}
        </Link>
      </div>
    </section>
  );
};

export default FeaturedRooms;
