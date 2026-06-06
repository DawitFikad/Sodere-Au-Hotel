import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRegHeart, FaGlobe } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';
import { languages } from '../../translations';
import logo from '../../assets/logo33.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { t, language, setLanguage } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setLangOpen(false); }, [language]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.rooms'), path: '/rooms' },
    { name: t('nav.amenities'), path: '/amenities' },
    { name: t('nav.gallery'), path: '/gallery' },
    { name: t('nav.reviews'), path: '/reviews' },
    { name: t('nav.offers'), path: '/offers' },
    { name: t('nav.faq'), path: '/faq' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled || !isHomePage ? 'bg-primary shadow-2xl py-2 border-b border-gold/30' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-[95%] mx-auto px-2">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <img
              src={logo}
              alt="Sodere Hotel AU"
              className="h-12 sm:h-14 md:h-20 w-auto"
            />
            <div className="flex flex-col ml-1 sm:ml-2">
              <span className="text-base sm:text-xl md:text-3xl font-black text-white tracking-tighter transition-colors duration-300 uppercase leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{t('nav.hotel_name')}</span>
              <span className="text-[10px] sm:text-xs md:text-sm tracking-[0.2em] font-black text-gold transition-colors duration-300 uppercase leading-none mt-1 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">{t('nav.hotel_sublabel')}</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-white/90 hover:text-gold transition-all duration-300 font-medium text-sm uppercase tracking-widest relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-white/90 hover:text-gold transition-all duration-300 flex items-center gap-1.5"
                title="Language"
              >
                <FaGlobe size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">{languages.find(l => l.code === language)?.label || 'EN'}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full right-0 mt-2 bg-primary border border-gold/30 rounded-2xl shadow-2xl overflow-hidden min-w-[160px]"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                        className={`block w-full text-left px-5 py-3 text-sm font-medium transition-all duration-200 hover:bg-gold/20 ${language === lang.code ? 'text-gold bg-gold/10' : 'text-white/80'}`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/wishlist"
              className="text-white/90 hover:text-gold transition-all duration-300"
              title={t('wishlist_button.add')}
            >
              <FaRegHeart size={22} />
            </Link>
            <Link
              to="/booking"
              className="bg-gold hover:bg-gold-light text-primary-dark px-8 py-2.5 rounded-xl font-semibold text-sm uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-gold/25 hover:shadow-xl"
            >
              {t('nav.book_now')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="text-gold transition-all duration-300"
              title="Language"
            >
              <FaGlobe size={20} />
            </button>
            {langOpen && (
              <div className="absolute top-full right-16 mt-2 bg-primary border border-gold/30 rounded-2xl shadow-2xl overflow-hidden min-w-[140px] z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                    className={`block w-full text-left px-5 py-3 text-sm font-medium transition-all duration-200 hover:bg-gold/20 ${language === lang.code ? 'text-gold bg-gold/10' : 'text-white/80'}`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gold focus:outline-none p-2"
            >
              {isOpen ? <HiX size={32} /> : <HiMenu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary border-t border-gold/20"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gold hover:text-gold-light border-b border-gold/10"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/wishlist"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-gold hover:text-gold-light border-b border-gold/10"
              >
                {t('nav.saved_rooms')}
              </Link>
              <div className="pt-4">
                <Link
                  to="/booking"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-gold hover:bg-gold-dark text-primary-dark font-semibold px-8 py-4 rounded-xl transition-all duration-300 uppercase tracking-widest text-sm"
                >
                  {t('nav.book_now')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
