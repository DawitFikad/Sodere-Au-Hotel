import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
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
          <img src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=1000&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            Contact <span className="text-gold">Us</span>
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
            We'd Love To Hear From You
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-8">Get In Touch</h2>
              <p className="text-slate-600 mb-10 leading-relaxed font-light text-lg">
                Have questions or need assistance with your booking? Our team is available 24/7 to help you.
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-secondary transition-colors duration-300 shadow-xl border border-slate-100">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg">Address</h4>
                  <p className="text-slate-600 font-light">Kirkos, Addis Ababa, Ethiopia</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-secondary transition-colors duration-300 shadow-xl border border-slate-100">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg">Phone</h4>
                  <p className="text-slate-600 font-light">091 271 7253</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-secondary transition-colors duration-300 shadow-xl border border-slate-100">
                  <FaWhatsapp />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg">WhatsApp</h4>
                  <p className="text-slate-600 font-light">+251 91 271 7253</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-secondary transition-colors duration-300 shadow-xl border border-slate-100">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg">Email</h4>
                  <p className="text-slate-600 font-light">info@auaddis.com</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:w-2/3 bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-8 border-accent">
            <h3 className="text-2xl sm:text-3xl font-bold mb-10">Send Us A Message</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Full Name</label>
                  <input type="text" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-5 focus:border-secondary focus:bg-white outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Email Address</label>
                  <input type="email" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-5 focus:border-secondary focus:bg-white outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Subject</label>
                <input type="text" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-5 focus:border-secondary focus:bg-white outline-none transition-all" placeholder="Reservation Inquiry" />
              </div>
              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Message</label>
                <textarea rows="6" className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-5 focus:border-secondary focus:bg-white outline-none transition-all resize-none" placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" className="btn-primary w-full py-6 text-xl font-bold !rounded-2xl">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[600px] w-full mt-24 border-t-8 border-accent">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.503437535565!2d38.75!3d9.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24c40!2sAU%20Addis%20Hotel!5e0!3m2!1sen!2set!4v1717560000000!5m2!1sen!2set"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
