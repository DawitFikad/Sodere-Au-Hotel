import { rooms } from '../../data/rooms';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaUserFriends, FaHeart, FaBriefcase, FaUser } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';

const travelerTypes = [
  { key: 'families', icon: FaUserFriends },
  { key: 'couples', icon: FaHeart },
  { key: 'business', icon: FaBriefcase },
  { key: 'solo', icon: FaUser },
];

const RoomRecommendations = () => {
  const { t } = useTranslation();
  return (
    <section className="section-container bg-accent">
      <div className="text-center mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{t('recommendations.heading')} <span className="text-gold-shimmer">{t('recommendations.highlight')}</span></h2>
        <div className="w-24 h-1.5 bg-gold-gradient mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)]"></div>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          {t('recommendations.desc')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {travelerTypes.map((type, idx) => {
          const matchingRooms = rooms.filter((r) => r.recommendedFor?.includes(type.key));
          return (
            <motion.div
              key={type.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 shadow-xl border border-gold/10 hover:shadow-gold/20 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary text-3xl shadow-lg border border-gold/10 group-hover:bg-gold-gradient transition-all duration-300">
                  <type.icon className="text-gold-24k group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{t(`recommendations.${type.key}`)}</h3>
                  <p className="text-slate-500 font-light text-sm">{t(`recommendations.${type.key}_desc`)}</p>
                </div>
              </div>
              <div className="space-y-4">
                {matchingRooms.map((room, i) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between p-4 rounded-2xl bg-accent/50 hover:bg-white hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <img src={room.image} alt={room.name} className="w-16 h-16 rounded-xl object-cover shadow-md" />
                      <div>
                        <p className="font-bold text-primary group-hover:text-gold-shimmer transition-colors">{t(`room_${room.id}_name`)}</p>
                        <p className="text-sm text-slate-500 font-light">{t('common.from')} ${room.price}{t('recommendations.per_night')}</p>
                      </div>
                    </div>
                    <Link
                      to={`/rooms`}
                      className="text-xs font-bold uppercase tracking-wider text-gold-24k hover:text-gold-shimmer transition-colors"
                    >
                      {t('recommendations.view')}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default RoomRecommendations;
