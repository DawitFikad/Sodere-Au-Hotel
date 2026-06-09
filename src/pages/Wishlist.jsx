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
          <img src="/sodere view 1.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('wishlist.header.heading')} <span className="text-gold-shimmer">{t('wishlist.header.highlight')}</span>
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
                className="gold-card group transition-all duration-500"
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-6 left-6 z-20">
                    <button onClick={() => toggleWishlist(room.id)} className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-gold-24k shadow-lg hover:scale-110 transition-all duration-300">
                      <FaHeart />
                    </button>
                  </div>
                  <div className="absolute top-6 right-6 bg-gold-gradient text-primary px-5 py-2 rounded-full font-bold shadow-lg text-sm border border-gold-light/30">
                    ${room.price}{t('common.per_night')}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-gold-shimmer transition-colors">{t(`room_${room.id}_name`)}</h3>
                  <div className="flex gap-4 mb-8">
                    {room.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 group-hover:border-gold/20 transition-colors">{a}</span>
                    ))}
                  </div>
                  <Link to="/booking" className="btn-primary block text-center shadow-xl shadow-gold/20">
                    {t('home.featured.view_details')}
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
