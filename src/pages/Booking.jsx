import { motion } from 'framer-motion';
import { rooms } from '../data/rooms';

const Booking = () => {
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
            Book Your <span className="text-gold">Stay</span>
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
            Reservation Request
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-[0_50px_100px_rgba(30,41,59,0.15)] overflow-hidden flex flex-col md:flex-row border-8 border-accent">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3 bg-primary p-12 lg:p-16 text-white flex flex-col justify-center"
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-secondary">Reservation Info</h3>
            <p className="mb-10 text-slate-300 italic font-light text-lg leading-relaxed">
              "Experience the best of Addis Ababa with AU Addis Hotel. Fill out the form and our team will get back to you within 24 hours."
            </p>
            <div className="space-y-6 text-sm font-medium">
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> Instant confirmation</p>
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> No booking fees</p>
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> Secure payment</p>
              <p className="flex items-center gap-3"><span className="text-secondary">✓</span> 24/7 Guest support</p>
            </div>
          </motion.div>
          <div className="md:w-2/3 p-12 lg:p-20">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Check-In Date</label>
                  <input type="date" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Check-Out Date</label>
                  <input type="date" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Adults</label>
                  <select className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all cursor-pointer">
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>3 Adults</option>
                    <option>4+ Adults</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Children</label>
                  <select className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all cursor-pointer">
                    <option>0 Children</option>
                    <option>1 Child</option>
                    <option>2 Children</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Select Room Type</label>
                <select className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all cursor-pointer">
                  {rooms.map(room => (
                    <option key={room.id}>{room.name} - ${room.price}/night</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Full Name</label>
                <input type="text" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" placeholder="John Doe" />
              </div>

              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Special Requests</label>
                <textarea rows="4" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all resize-none" placeholder="Any special needs?"></textarea>
              </div>

              <button type="submit" className="btn-primary w-full py-6 text-xl font-bold !rounded-2xl shadow-2xl hover:shadow-gold/40">Request Reservation</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
