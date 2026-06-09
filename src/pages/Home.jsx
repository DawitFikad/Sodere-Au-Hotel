import Hero from '../components/home/Hero';
import FeaturedRooms from '../components/home/FeaturedRooms';
import AmenitiesPreview from '../components/home/AmenitiesPreview';
import RoomRecommendations from '../components/home/RoomRecommendations';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';

const Home = () => {
  const { t } = useTranslation();

  const reviews = [
    {
      name: 'Alastair C.',
      rating: 5,
      text: 'Good rooms, great very friendly staff, tasty food, excellent value - this was the perfect and most welcoming base for the time spent in Addis.',
      source: 'Tripadvisor'
    },
    {
      name: 'John Doe',
      rating: 4,
      text: 'Great location in the Kirkos neighborhood. Close to Meskel Square and museums. The staff is very helpful.',
      source: 'Google Reviews'
    },
    {
      name: 'Sarah Miller',
      rating: 5,
      text: 'A true boutique gem in Addis. The atmosphere is cozy and the service is personalized. Highly recommend the coffee shop!',
      source: 'Booking.com'
    }
  ];

  return (
    <main>
      <Hero />
      
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-primary/5 text-9xl font-bold select-none -z-10">
              {t('home.luxury.bg_text')}
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8">{t('home.luxury.heading')} <span className="text-gold-shimmer">{t('home.luxury.highlight')}</span></h2>
            <div className="w-20 h-1.5 bg-gold-gradient mx-auto mb-10 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)]"></div>
            <p className="text-slate-600 max-w-4xl mx-auto text-lg leading-relaxed font-light">
              {t('home.luxury.desc')}
            </p>
          </motion.div>
        </div>
      </section>

      <FeaturedRooms />
      <AmenitiesPreview />
      <RoomRecommendations />

      {/* Reviews Section */}
      <section className="section-container bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient opacity-30"></div>
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">{t('home.reviews.heading')}</h2>
          <div className="w-24 h-1.5 bg-gold-gradient mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-primary-light/30 p-8 rounded-2xl relative border border-gold/10 backdrop-blur-sm hover:border-gold/30 transition-all duration-300 group"
            >
              <FaQuoteLeft className="text-gold-24k text-4xl mb-6 opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} className="text-gold-24k drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]" />
                ))}
              </div>
              <p className="text-slate-200 mb-6 italic font-light">"{review.text}"</p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-bold text-gold-shimmer">{review.name}</p>
                <p className="text-sm text-slate-400">{review.source}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location Summary */}
      <section className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center gap-16"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">{t('home.location.heading')}</h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg font-light">
              {t('home.location.desc')}
            </p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(255,215,0,0.15)' }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl border-l-8 border-gold-24k shadow-xl"
            >
              <p className="font-bold text-primary mb-3 text-xl">{t('home.location.summary')}</p>
              <div className="space-y-2">
                <p className="text-slate-600 flex items-center gap-2"><span className="w-2.5 h-2.5 bg-gold-gradient rounded-full"></span> {t('home.location.neighborhood')}</p>
                <p className="text-slate-600 flex items-center gap-2"><span className="w-2.5 h-2.5 bg-gold-gradient rounded-full"></span> {t('home.location.rating')}</p>
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.503437565535!2d38.75!3d9.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24c40!2sAU%20Addis%20Hotel!5e0!3m2!1sen!2set!4v1717560000000!5m2!1sen!2set"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
};

export default Home;
