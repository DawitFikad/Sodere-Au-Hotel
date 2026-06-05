import { rooms } from '../../data/rooms';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FeaturedRooms = () => {
  return (
    <section className="section-container bg-white">
      <div className="text-center mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Our Rooms & <span className="text-gold">Suites</span></h2>
        <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Immerse yourself in comfort and style. Each room at AU Addis Hotel is designed with your relaxation in mind.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {rooms.map((room, index) => (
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
                alt={room.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-500"></div>
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="absolute top-6 right-6 bg-secondary text-primary px-6 py-2 rounded-full font-bold shadow-lg"
              >
                ${room.price}/night
              </motion.div>
            </div>
            <div className="p-10">
              <h3 className="text-3xl font-bold mb-4 group-hover:text-secondary transition-colors duration-300">{room.name}</h3>
              <p className="text-slate-600 mb-8 line-clamp-2 leading-relaxed font-light">{room.description}</p>
              <div className="flex flex-wrap gap-3 mb-10">
                {room.amenities.slice(0, 3).map((amenity) => (
                  <span key={amenity} className="text-[10px] bg-white text-primary border border-slate-100 px-4 py-2 rounded-full font-bold uppercase tracking-[0.1em]">
                    {amenity}
                  </span>
                ))}
              </div>
              <Link
                to={`/rooms`}
                className="relative overflow-hidden group/btn block text-center border-2 border-primary text-primary py-4 rounded-xl font-bold transition-all duration-300"
              >
                <span className="relative z-10 group-hover/btn:text-white transition-colors duration-300">View Details</span>
                <div className="absolute inset-0 bg-gold translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-16">
        <Link to="/rooms" className="btn-primary inline-block">
          View All Rooms
        </Link>
      </div>
    </section>
  );
};

export default FeaturedRooms;
