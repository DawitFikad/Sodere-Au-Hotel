import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';
import logo from '../../assets/logo33.png';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <img
                src={logo}
                alt="Sodere Hotel AU"
                className="h-12 w-auto"
              />
              <div className="flex flex-col">
                <span className="text-3xl font-bold tracking-wider text-white transition-colors duration-300">{t('nav.hotel_name')}</span>
                <span className="text-xs tracking-[0.4em] font-bold text-gold">{t('nav.hotel_sublabel')}</span>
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
                  whileHover={{ y: -5, backgroundColor: '#d4b483', color: '#1e293b' }}
                  href={social.href} 
                  className="w-12 h-12 rounded-xl bg-primary-light/50 flex items-center justify-center transition-all duration-300 text-white shadow-lg"
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-10 text-white relative inline-block">
              {t('footer.quick_links')}
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full"></span>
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
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-slate-300 hover:text-secondary transition-all duration-300 relative group flex items-center font-light"
                  >
                    <span className="w-0 group-hover:w-3 h-[2px] bg-secondary mr-0 group-hover:mr-3 transition-all duration-300 rounded-full"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-10 text-white relative inline-block">
              {t('footer.get_in_touch')}
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full"></span>
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary-light/50 flex items-center justify-center text-secondary flex-shrink-0 group-hover:bg-secondary group-hover:text-primary transition-all duration-300 shadow-md">
                  <FaMapMarkerAlt />
                </div>
                <span className="text-slate-300 font-light mt-1">{t('footer.address')}</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary-light/50 flex items-center justify-center text-secondary flex-shrink-0 group-hover:bg-secondary group-hover:text-primary transition-all duration-300 shadow-md">
                  <FaPhoneAlt />
                </div>
                <span className="text-slate-300 font-light">{t('footer.phone')}</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-lg bg-primary-light/50 flex items-center justify-center text-secondary flex-shrink-0 group-hover:bg-secondary group-hover:text-primary transition-all duration-300 shadow-md">
                  <FaEnvelope />
                </div>
                <span className="text-slate-300 font-light">{t('footer.email')}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-bold mb-10 text-white relative inline-block">
              {t('footer.newsletter_heading')}
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full"></span>
            </h4>
            <p className="text-slate-300 mb-6 font-light">{t('footer.newsletter_desc')}</p>
            <form className="flex flex-col space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={t('footer.newsletter_placeholder')}
                className="bg-primary-light/30 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-secondary outline-none transition-all placeholder:text-slate-500 font-light"
              />
              <button type="submit" className="bg-gradient-to-r from-[#F9E076] via-[#D4AF37] to-[#F9E076] hover:from-[#D4AF37] hover:via-[#F9E076] hover:to-[#D4AF37] text-black font-black py-4 rounded-xl transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.3)] uppercase tracking-widest">{t('footer.newsletter_subscribe')}</button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p className="font-light">© 2026 {t('footer.copyright')}</p>
          <div className="flex space-x-8 mt-6 md:mt-0 font-light">
            <a href="#" className="hover:text-secondary transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-secondary transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
