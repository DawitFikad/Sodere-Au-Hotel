import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';
import logo from '../../assets/logo33.png';

const Footer = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const socialVariants = {
    hover: { 
      scale: 1.2, 
      rotate: 360,
      backgroundColor: '#FFD700', 
      color: '#000000',
      transition: { duration: 0.5, ease: "easeInOut" }
    }
  };

  return (
    <footer className="bg-primary text-white pt-24 pb-12 border-t border-gold/20">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <motion.div variants={textVariants}>
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <img
                src={logo}
                alt="Sodere Hotel AU"
                className="h-12 w-auto"
              />
              <div>
                <span className="text-3xl font-bold tracking-wider text-white transition-colors duration-300 group-hover:text-gold-24k">{t('nav.hotel_name')} <span className="text-xs tracking-[0.4em] text-gold-shimmer drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">{t('nav.hotel_sublabel')}</span></span>
              </div>
            </Link>
            <p className="text-slate-300 mb-8 leading-relaxed font-light">
              {t('footer.brand_desc')}
            </p>
            <div className="flex space-x-5">
              {[
                { icon: FaFacebookF, href: '#' },
                { icon: FaInstagram, href: '#' },
                { icon: FaTwitter, href: '#' },
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  variants={socialVariants}
                  whileHover="hover"
                  href={social.href} 
                  className="w-12 h-12 rounded-xl bg-primary-light/50 flex items-center justify-center transition-all duration-300 text-white shadow-lg border border-gold/20"
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={textVariants}>
            <h4 className="text-xl font-bold mb-10 text-white relative inline-block">
              {t('footer.quick_links')}
              <span className="absolute -bottom-2 left-0 w-12 h-1.5 bg-gold-gradient rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]"></span>
            </h4>
            <ul className="space-y-5">
              {[
                { name: t('footer.link_rooms'), path: '/rooms' },
                { name: t('footer.link_amenities'), path: '/amenities' },
                { name: t('footer.link_gallery'), path: '/gallery' },
                { name: t('footer.link_reviews'), path: '/reviews' },
                { name: t('footer.link_offers'), path: '/offers' },
                { name: t('footer.link_faq'), path: '/faq' },
                { name: t('footer.link_contact'), path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-white/60 transition-all duration-300 flex items-center gap-3 group"
                  >
                    <span className="w-2 h-2 rounded-full bg-gold-24k/0 group-hover:bg-gold-gradient group-hover:shadow-[0_0_12px_rgba(255,215,0,0.9)] transition-all duration-300"></span>
                    <span className="group-hover:text-gold group-hover:drop-shadow-[0_0_8px_rgba(255,215,0,0.6)] group-hover:translate-x-2 transition-all duration-300">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={textVariants}>
            <h4 className="text-xl font-bold mb-10 text-white relative inline-block">
              {t('footer.get_in_touch')}
              <span className="absolute -bottom-2 left-0 w-12 h-1.5 bg-gold-gradient rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]"></span>
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary-light/50 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-gold-gradient group-hover:text-[#FFD700] transition-all duration-300 shadow-md hover:shadow-[0_0_25px_rgba(255,215,0,0.8)]">
                  <FaMapMarkerAlt />
                </div>
                <span className="text-slate-300 font-light mt-1">{t('footer.address')}</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary-light/50 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-gold-gradient group-hover:text-[#FFD700] transition-all duration-300 shadow-md hover:shadow-[0_0_25px_rgba(255,215,0,0.8)]">
                  <FaPhoneAlt />
                </div>
                <span className="text-slate-300 font-light">{t('footer.phone')}</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary-light/50 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-gold-gradient group-hover:text-[#FFD700] transition-all duration-300 shadow-md hover:shadow-[0_0_25px_rgba(255,215,0,0.8)]">
                  <FaEnvelope />
                </div>
                <span className="text-slate-300 font-light">{t('footer.email')}</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={textVariants}>
            <h4 className="text-xl font-bold mb-10 text-white relative inline-block">
              {t('footer.newsletter_heading')}
              <span className="absolute -bottom-2 left-0 w-12 h-1.5 bg-gold-gradient rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]"></span>
            </h4>
            <p className="text-slate-300 mb-6 font-light">{t('footer.newsletter_desc')}</p>
            <form className="flex flex-col space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={t('footer.newsletter_placeholder')}
                className="bg-primary-light/30 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold outline-none transition-all placeholder:text-slate-500 font-light"
              />
              <button type="submit" className="btn-primary py-4 rounded-xl shadow-[0_0_20px_rgba(255,215,0,0.3)]">{t('footer.newsletter_subscribe')}</button>
            </form>
          </motion.div>
        </div>

        <motion.div variants={textVariants} className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p className="font-light">© 2026 {t('footer.copyright')}</p>
          <div className="flex space-x-8 mt-6 md:mt-0 font-light">
            <a href="#" className="hover:text-gold-shimmer transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-gold-shimmer transition-colors">{t('footer.terms')}</a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
