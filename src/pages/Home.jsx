import Hero from '../components/home/Hero';
import FeaturedRooms from '../components/home/FeaturedRooms';
import AmenitiesPreview from '../components/home/AmenitiesPreview';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const Home = () => {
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
              Luxury
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8">Experience Pure <span className="text-gold">Luxury</span></h2>
            <div className="w-20 h-1 bg-secondary mx-auto mb-10"></div>
            <p className="text-slate-600 max-w-4xl mx-auto text-lg leading-relaxed font-light">
              Located in the vibrant Kirkos neighborhood, AU Addis Hotel is your gateway to the rich history and culture of Addis Ababa. Whether you're here for business or leisure, our boutique sanctuary offers an unparalleled experience of Ethiopian hospitality.
            </p>
          </motion.div>
        </div>
      </section>

      <FeaturedRooms />
      <AmenitiesPreview />

      {/* Reviews Section */}
      <section className="section-container bg-primary text-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Guest Reviews</h2>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-primary-light/30 p-8 rounded-2xl relative border border-white/10 backdrop-blur-sm"
            >
              <FaQuoteLeft className="text-secondary text-4xl mb-6 opacity-50" />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} className="text-secondary" />
                ))}
              </div>
              <p className="text-slate-200 mb-6 italic font-light">"{review.text}"</p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-bold text-secondary">{review.name}</p>
                <p className="text-sm text-slate-400">{review.source}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location Summary */}
      <section className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Perfect Location</h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg font-light">
              Situated in the Kirkos neighborhood, the government hub of Addis Ababa. We are just minutes away from Meskel Square, history museums, and upscale restaurants.
            </p>
            <div className="bg-white p-8 rounded-2xl border-l-8 border-secondary shadow-xl">
              <p className="font-bold text-primary mb-3 text-xl">Location Summary:</p>
              <div className="space-y-2">
                <p className="text-slate-600 flex items-center gap-2"><span className="w-2 h-2 bg-secondary rounded-full"></span> Neighborhood: Kirkos</p>
                <p className="text-slate-600 flex items-center gap-2"><span className="w-2 h-2 bg-secondary rounded-full"></span> Rating: 3.6 - Great for visitors</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.503437535565!2d38.75!3d9.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24c40!2sAU%20Addis%20Hotel!5e0!3m2!1sen!2set!4v1717560000000!5m2!1sen!2set"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
