import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheck, FaTimes, FaBed, FaUserFriends, FaRulerCombined, FaStar, FaExchangeAlt } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';
import { rooms } from '../data/rooms';

const allAmenities = [...new Set(rooms.flatMap((r) => r.amenities))];
const allServices = [...new Set(rooms.flatMap((r) => r.includedServices || []))];

const CompareRooms = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState([rooms[0]?.id, rooms[1]?.id]);

  const toggleRoom = (id) => {
    if (selected.includes(id)) {
      if (selected.length > 2) setSelected(selected.filter((sid) => sid !== id));
    } else {
      if (selected.length < 4) setSelected([...selected, id]);
    }
  };

  const compareRooms = rooms.filter((r) => selected.includes(r.id));

  return (
    <div className="pt-24 bg-white">
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="/sodere view 4.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('compare.header.heading')} <span className="text-gold-shimmer">{t('compare.header.highlight')}</span>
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
            {t('compare.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-slate-600 font-light mb-6 text-lg">{t('compare.select_label')} ({selected.length} {t('compare.selected')})</p>
          <div className="flex flex-wrap gap-4">
            {rooms.map((room) => {
              const isSelected = selected.includes(room.id);
              return (
                <button
                  key={room.id}
                  onClick={() => toggleRoom(room.id)}
                  disabled={!isSelected && selected.length >= 4}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition-all border-2 ${
                    isSelected
                      ? 'bg-gold-gradient text-primary border-gold shadow-xl'
                      : 'bg-accent text-slate-600 border-transparent hover:border-gold/30'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  {room.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {compareRooms.length < 2 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-accent rounded-3xl flex items-center justify-center text-slate-300 text-5xl mx-auto mb-8 shadow-xl">
              <FaExchangeAlt />
            </div>
            <h2 className="text-3xl font-bold mb-4">{t('compare.no_selection.heading')}</h2>
            <p className="text-slate-500 font-light text-lg">{t('compare.no_selection.desc')}</p>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <div className="min-w-[700px]">
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${compareRooms.length}, 1fr)` }}>
                {[
                  { label: t('compare.label_room'), key: 'name', render: (r) => t(`room_${r.id}_name`) },
                  { label: 'Image', key: 'image', render: (r) => (
                    <img src={r.image} alt={r.name} className="w-full h-40 object-cover rounded-2xl shadow-lg" />
                  )},
                  { label: t('compare.label_price'), key: 'price', render: (r) => (
                    <span className="text-2xl font-bold text-gold-shimmer">${r.price}<span className="text-sm text-slate-400 font-light">{t('compare.per_night')}</span></span>
                  )},
                  { label: t('compare.label_bed'), key: 'bed', icon: FaBed, render: (r) => r.bedType || '—' },
                  { label: t('compare.label_capacity'), key: 'capacity', icon: FaUserFriends, render: (r) => `${r.capacity || '—'} ${t('common.guests')}` },
                  { label: t('compare.label_size'), key: 'size', icon: FaRulerCombined, render: (r) => r.roomSize || '—' },
                  { label: t('compare.label_rating'), key: 'rating', icon: FaStar, render: () => (
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <FaStar key={i} className="text-gold-24k" size={14} />
                      ))}
                    </div>
                  )},
                  ...allAmenities.map((amenity) => ({
                    label: amenity,
                    key: amenity,
                    render: (r) => r.amenities.includes(amenity) ? (
                      <FaCheck className="text-gold-24k mx-auto drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]" size={18} />
                    ) : (
                      <FaTimes className="text-slate-300 mx-auto" size={18} />
                    ),
                  })),
                  ...allServices.map((service) => ({
                    label: service,
                    key: service,
                    render: (r) => (r.includedServices || []).includes(service) ? (
                      <FaCheck className="text-gold-24k mx-auto drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]" size={18} />
                    ) : (
                      <FaTimes className="text-slate-300 mx-auto" size={18} />
                    ),
                  })),
                  { label: '', key: 'cta', render: (r) => (
                    <Link to="/booking" className="btn-primary text-sm px-4 py-3 !rounded-xl block text-center whitespace-nowrap">
                      {t('compare.book')}
                    </Link>
                  )},
                ].map((row) => (
                  <div key={row.key} className="contents">
                    <div className="flex items-center gap-3 py-5 px-4 bg-accent rounded-2xl font-bold text-primary text-sm">
                      {row.icon && <row.icon className="text-gold-24k flex-shrink-0" size={16} />}
                      {row.label}
                    </div>
                    {compareRooms.map((room) => (
                      <div key={room.id} className="flex items-center justify-center py-5 px-4 text-center text-slate-600 font-light border-b border-slate-100">
                        {row.render(room)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default CompareRooms;
