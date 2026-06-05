import { amenities } from '../../data/amenities';
import { motion } from 'framer-motion';

const AmenitiesPreview = () => {
  return (
    <section className="section-container bg-accent">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2">
          <span className="text-secondary font-bold uppercase tracking-[0.3em] text-sm mb-6 block">World-Class Services</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 leading-tight">Everything You Need For A Perfect Stay</h2>
          <p className="text-slate-600 mb-12 text-lg font-light leading-relaxed">
            At AU Addis Hotel, we pride ourselves on providing exceptional service and top-notch amenities. From our gourmet restaurant to our state-of-the-art fitness center, every detail is crafted for your comfort.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {amenities.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ x: 10 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-6 group cursor-default"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-secondary group-hover:text-primary transition-all duration-300 shadow-xl group-hover:shadow-secondary/20 rotate-3 group-hover:rotate-0 border border-slate-100">
                  <item.icon />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg group-hover:text-secondary transition-colors duration-300">{item.name}</h4>
                  <p className="text-sm text-slate-400 font-light">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="lg:w-1/2 relative">
          <div className="grid grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <img 
                src="https://images.unsplash.com/photo-1551882547-ff43c63efe81?q=80&w=1000&auto=format&fit=crop" 
                alt="Hotel Service" 
                className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 border-4 border-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop" 
                alt="Hotel Interior" 
                className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 border-4 border-white"
              />
            </motion.div>
          </div>
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute -bottom-12 -left-12 bg-primary text-white p-12 rounded-3xl shadow-[0_30px_60px_rgba(30,41,59,0.3)] hidden md:block border-4 border-white"
          >
            <p className="text-5xl font-bold mb-2 text-secondary">10+</p>
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-white/70">Years of Excellence</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesPreview;
