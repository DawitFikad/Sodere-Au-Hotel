import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';

const InquiryForm = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', question: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'a68e062e-a8ea-49d3-b46e-ca8dc324bfdc',
          subject: 'New Quick Inquiry - Sodere Hotel AU',
          ...form,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: 'success', text: t('inquiry.thanks_message') });
        setForm({ name: '', email: '', question: '' });
      } else {
        setStatus({ type: 'error', text: data.message || 'Something went wrong.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please try again.' });
    }
    setLoading(false);
  };

  if (status.type === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-primary rounded-[3rem] p-16 text-center shadow-2xl border-8 border-gold/10"
      >
        <FaCheckCircle className="text-gold-24k text-7xl mx-auto mb-8 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]" />
        <h3 className="text-3xl font-bold text-white mb-4">{t('inquiry.thanks_heading')}</h3>
        <p className="text-slate-300 text-lg font-light">{t('inquiry.thanks_message')}</p>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-8 border-gold/5">
      <div className="flex items-center gap-6 mb-10">
        <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary text-3xl shadow-xl border border-gold/10">
          <FaPaperPlane className="text-gold-24k" />
        </div>
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold">{t('inquiry.heading')}</h3>
          <p className="text-slate-500 font-light">{t('inquiry.desc')}</p>
        </div>
      </div>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <input type="hidden" name="access_key" value="a68e062e-a8ea-49d3-b46e-ca8dc324bfdc" />
        <input type="hidden" name="subject" value="New Quick Inquiry - Sodere Hotel AU" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('inquiry.name_label')}</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-4 focus:border-gold focus:bg-white outline-none transition-all" placeholder={t('inquiry.name_placeholder')} />
          </div>
          <div>
            <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('inquiry.email_label')}</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-4 focus:border-gold focus:bg-white outline-none transition-all" placeholder={t('inquiry.email_placeholder')} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('inquiry.question_label')}</label>
          <textarea rows="4" name="question" value={form.question} onChange={handleChange} required className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-4 focus:border-gold focus:bg-white outline-none transition-all resize-none" placeholder={t('inquiry.question_placeholder')}></textarea>
        </div>
        {status.type === 'error' && (
          <p className="text-red-400 text-sm font-medium text-center">{status.text}</p>
        )}
        <button type="submit" disabled={loading} className="btn-primary w-full py-5 text-lg font-bold !rounded-2xl flex items-center justify-center gap-3 disabled:opacity-60">
          {loading ? <FaSpinner className="animate-spin" size={16} /> : <FaPaperPlane size={16} />}
          {loading ? 'Sending...' : t('inquiry.submit')}
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
