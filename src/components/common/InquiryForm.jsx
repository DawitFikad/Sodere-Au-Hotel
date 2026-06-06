import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';

const InquiryForm = () => {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-primary rounded-[3rem] p-16 text-center shadow-2xl border-8 border-accent"
      >
        <FaCheckCircle className="text-secondary text-7xl mx-auto mb-8" />
        <h3 className="text-3xl font-bold text-white mb-4">{t('inquiry.thanks_heading')}</h3>
        <p className="text-slate-300 text-lg font-light">{t('inquiry.thanks_message')}</p>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-8 border-accent">
      <div className="flex items-center gap-6 mb-10">
        <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary text-3xl shadow-xl">
          <FaPaperPlane />
        </div>
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold">{t('inquiry.heading')}</h3>
          <p className="text-slate-500 font-light">{t('inquiry.desc')}</p>
        </div>
      </div>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('inquiry.name_label')}</label>
            <input type="text" required className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" placeholder={t('inquiry.name_placeholder')} />
          </div>
          <div>
            <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('inquiry.email_label')}</label>
            <input type="email" required className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all" placeholder={t('inquiry.email_placeholder')} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('inquiry.question_label')}</label>
          <textarea rows="4" required className="w-full bg-accent border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary focus:bg-white outline-none transition-all resize-none" placeholder={t('inquiry.question_placeholder')}></textarea>
        </div>
        <button type="submit" className="btn-primary w-full py-5 text-lg font-bold !rounded-2xl flex items-center justify-center gap-3">
          <FaPaperPlane size={16} />
          {t('inquiry.submit')}
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
