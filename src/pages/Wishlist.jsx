import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';
import { rooms } from '../data/rooms';
import { getWishlist } from '../components/common/WishlistButton';

const STORAGE_KEY = 'auhotel_wishlist';

const Wishlist = () => {
  const { t } = useTranslation();
  const [wishlistedIds, setWishlistedIds] = useState([]);

  const load = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      setWishlistedIds(stored ? JSON.parse(stored) : []);
    } catch { setWishlistedIds([]); }
  };

  useEffect(() => { load(); }, []);

  const toggleWishlist = (roomId) => {
    let updated = [...wishlistedIds];
    if (updated.includes(roomId)) {
      updated = updated.filter((id) => id !== roomId);
    } else {
      updated.push(roomId);
    }
    setWishlistedIds(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const wishlistedRooms = rooms.filter((r) => wishlistedIds.includes(r.id));

  return (
    <div className="pt-24 bg-white">
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc?q=80&w=1000&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            {t('wishlist.header.heading')} <span className="text-gold">{t('wishlist.header.highlight')}</span>
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-secondary mx-auto mb-8 shadow-lg"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-secondary uppercase tracking-[0.5em] font-bold text-sm drop-shadow-md"
          >
            {t('wishlist.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        {wishlistedRooms.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-accent rounded-3xl flex items-center justify-center text-slate-300 text-5xl mx-auto mb-8 shadow-xl">
              <FaRegHeart />
            </div>
            <h2 className="text-3xl font-bold mb-4">{t('wishlist.empty.heading')}</h2>
            <p className="text-slate-500 font-light text-lg mb-10 max-w-md mx-auto">
              {t('wishlist.empty.desc')}
            </p>
            <Link to="/rooms" className="btn-primary inline-block px-12 py-5 text-lg font-bold !rounded-2xl">
              {t('wishlist.empty.cta')}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {wishlistedRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -15 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-accent rounded-3xl overflow-hidden shadow-xl group hover:shadow-gold/20 transition-all duration-500 border border-slate-100"
              >
                <div className="relative h-80 overflow-hidden">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-500"></div>
                  <div className="absolute top-6 right-6 bg-secondary text-primary px-6 py-2 rounded-full font-bold shadow-lg">
                    ${room.price}{t('common.per_night')}
                  </div>
                  <button
                    onClick={() => toggleWishlist(room.id)}
                    className="absolute top-6 left-6 w-12 h-12 bg-red-500 text-white rounded-2xl flex items-center justify-center shadow-xl transition-all hover:scale-110"
                  >
                    <FaHeart size={20} />
                  </button>
                </div>
                <div className="p-10">
                  <h3 className="text-3xl font-bold mb-4 group-hover:text-secondary transition-colors duration-300">{t(`room_${room.id}_name`)}</h3>
                  <p className="text-slate-600 mb-8 line-clamp-2 leading-relaxed font-light">{t(`room_${room.id}_desc`)}</p>
                  <div className="flex flex-wrap gap-3 mb-10">
                    {(() => {
                      const translated = t(`room_${room.id}_amenities`);
                      const amens = Array.isArray(translated) ? translated : room.amenities;
                      return amens.slice(0, 3).map((amenity) => (
                        <span key={amenity} className="text-[10px] bg-white text-primary border border-slate-100 px-4 py-2 rounded-full font-bold uppercase tracking-[0.1em]">
                          {amenity}
                        </span>
                      ));
                    })()}
                  </div>
                  <Link
                    to="/booking"
                    className="btn-primary w-full block text-center py-5 text-lg font-bold !rounded-2xl"
                  >
                    {t('wishlist.book')}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Wishlist;
