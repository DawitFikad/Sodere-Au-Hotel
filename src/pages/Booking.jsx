import { useState } from 'react';
import { motion } from 'framer-motion';
import { rooms } from '../data/rooms';
import { useTranslation } from '../context/LanguageContext';
import BookingProgress from '../components/common/BookingProgress';

const Booking = () => {
  const { t } = useTranslation();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');
  const [availability, setAvailability] = useState(null);
  const [searched, setSearched] = useState(false);

  const checkAvailability = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) return;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (outDate <= inDate) return;
    const nights = Math.ceil((outDate - inDate) / (1000 * 60 * 60 * 24));
    const guestCount = parseInt(guests.split(' ')[0]) || 1;
    const available = rooms.filter((r) => (r.capacity || 2) >= guestCount);
    setAvailability({ nights, rooms: available });
    setSearched(true);
  };

  return (
    <div className="pt-24 bg-white">
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            {t('booking.header.heading')} <span className="text-gold">{t('booking.header.highlight')}</span>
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
            {t('booking.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <BookingProgress currentStep="room" />

        {/* Availability Checker */}
        <div className="max-w-5xl mx-auto mb-16 bg-accent p-10 rounded-[3rem] shadow-xl border border-slate-100">
          <h3 className="text-2xl font-bold mb-8 text-center">{t('booking.availability.heading')}</h3>
          <form onSubmit={checkAvailability} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <div>
              <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.availability.checkin')}</label>
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required className="w-full bg-white border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.availability.checkout')}</label>
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required className="w-full bg-white border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.availability.guests')}</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full bg-white border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary outline-none transition-all cursor-pointer">
                <option>1 {t('common.guest')}</option>
                <option>2 {t('common.guests')}</option>
                <option>3 {t('common.guests')}</option>
                <option>4 {t('common.guests')}</option>
              </select>
            </div>
            <button type="submit" className="btn-primary w-full py-4 text-lg font-bold !rounded-2xl">{t('booking.availability.search')}</button>
          </form>

          {searched && availability && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 pt-10 border-t border-slate-200"
            >
              <p className="text-slate-600 font-light mb-6">
                {availability.rooms.length > 0
                  ? `${availability.rooms.length} ${t('booking.availability.available')} ${availability.nights} ${t('booking.availability.nights')} ${guests.toLowerCase()}`
                  : t('booking.availability.no_results')}
              </p>
              {availability.rooms.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availability.rooms.map((room, i) => (
                    <motion.div
                      key={room.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 flex items-center gap-4 group hover:shadow-gold/10 transition-shadow cursor-pointer"
                    >
                      <img src={room.image} alt={t(`room_${room.id}_name`)} className="w-20 h-20 rounded-xl object-cover shadow-md flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-primary group-hover:text-secondary transition-colors truncate">{t(`room_${room.id}_name`)}</p>
                        <p className="text-secondary font-bold">${room.price}<span className="text-xs text-slate-400 font-light">{t('common.per_night')}</span></p>
                        <p className="text-xs text-slate-400 font-light">{t('booking.availability.up_to')} {room.capacity || 2} {t('common.guests')}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
          {searched && !availability && (
            <p className="mt-6 text-red-400 font-medium">{t('booking.availability.invalid_dates')}</p>
          )}
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-[0_50px_100px_rgba(30,41,59,0.15)] overflow-hidden flex flex-col md:flex-row border-8 border-accent">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3 bg-primary p-12 lg:p-16 text-white flex flex-col justify-center"
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-secondary">{t('booking.info.heading')}</h3>
            <p className="mb-10 text-slate-300 italic font-light text-lg leading-relaxed">
              "{t('booking.info.quote')}"
            </p>
            <div className="space-y-6 text-sm font-medium">
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> {t('booking.info.feature1')}</p>
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> {t('booking.info.feature2')}</p>
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> {t('booking.info.feature3')}</p>
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> {t('booking.info.feature4')}</p>
            </div>
          </motion.div>
          <div className="md:w-2/3 p-12 lg:p-20">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.checkin')}</label>
                  <input type="date" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.checkout')}</label>
                  <input type="date" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.adults')}</label>
                  <select className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all cursor-pointer">
                    <option>1 {t('common.guest')}</option>
                    <option>2 {t('common.guests')}</option>
                    <option>3 {t('common.guests')}</option>
                    <option>4+ {t('common.guests')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.children')}</label>
                  <select className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all cursor-pointer">
                    <option>0 {t('booking.form.children')}</option>
                    <option>1 {t('booking.form.children')}</option>
                    <option>2 {t('booking.form.children')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.room_type')}</label>
                <select className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all cursor-pointer">
                  {rooms.map(room => (
                    <option key={room.id}>{t(`room_${room.id}_name`)} - ${room.price}{t('common.per_night')}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.name')}</label>
                <input type="text" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" placeholder={t('booking.form.name_placeholder')} />
              </div>

              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('booking.form.requests')}</label>
                <textarea rows="4" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all resize-none" placeholder={t('booking.form.requests_placeholder')}></textarea>
              </div>

              <button type="submit" className="btn-primary w-full py-6 text-xl font-bold !rounded-2xl shadow-2xl hover:shadow-gold/40">{t('booking.form.submit')}</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
