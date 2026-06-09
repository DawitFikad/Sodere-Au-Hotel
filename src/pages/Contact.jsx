import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';
import InquiryForm from '../components/common/InquiryForm';

const Contact = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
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
          ...form,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: 'success', text: 'Message sent successfully!' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', text: data.message || 'Something went wrong.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please try again.' });
    }
    setLoading(false);
  };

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
          <img src="/sodere view 3.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('contact.header.heading')} <span className="text-gold-shimmer">{t('contact.header.highlight')}</span>
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "150px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1.5 bg-gold-gradient mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.5)]"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-gold-24k uppercase tracking-[0.5em] font-bold text-sm drop-shadow-md"
          >
            {t('contact.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/3 space-y-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-8">{t('contact.get_in_touch')}</h2>
              <p className="text-slate-600 mb-10 leading-relaxed font-light text-lg">
                {t('contact.desc')}
              </p>
            </motion.div>
            
            <div className="space-y-8">
              {[
                { icon: FaMapMarkerAlt, label: 'address_label', value: 'address_value' },
                { icon: FaPhoneAlt, label: 'phone_label', value: 'phone_value' },
                { icon: FaWhatsapp, label: 'whatsapp_label', value: 'whatsapp_value' },
                { icon: FaEnvelope, label: 'email_label', value: 'email_value' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary text-2xl flex-shrink-0 group-hover:bg-gold-gradient group-hover:scale-110 transition-all duration-300 shadow-xl border border-gold/10 group-hover:border-gold/30">
                    <item.icon />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg group-hover:text-gold-shimmer transition-colors">{t(`contact.${item.label}`)}</h4>
                    <p className="text-slate-600 font-light">{t(`contact.${item.value}`)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-2/3 bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-8 border-accent"
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold mb-10"
            >
              {t('contact.form.heading')}
            </motion.h3>
            {status.type === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-primary rounded-[2rem] p-16 text-center"
              >
                <FaCheckCircle className="text-gold-24k text-6xl mx-auto mb-6 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]" />
                <h3 className="text-3xl font-bold text-white mb-4">Thank You!</h3>
                <p className="text-slate-300 font-light text-lg">{status.text}</p>
              </motion.div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <input type="hidden" name="access_key" value="a68e062e-a8ea-49d3-b46e-ca8dc324bfdc" />
                <input type="hidden" name="subject" value="New Contact Form Submission - Sodere Hotel AU" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('contact.form.name_label')}</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-5 focus:border-gold focus:bg-white focus:shadow-[0_0_15px_rgba(255,215,0,0.2)] outline-none transition-all" placeholder={t('contact.form.name_placeholder')} />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('contact.form.email_label')}</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-5 focus:border-gold focus:bg-white focus:shadow-[0_0_15px_rgba(255,215,0,0.2)] outline-none transition-all" placeholder={t('contact.form.email_placeholder')} />
                  </motion.div>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('contact.form.subject_label')}</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-5 focus:border-gold focus:bg-white focus:shadow-[0_0_15px_rgba(255,215,0,0.2)] outline-none transition-all" placeholder={t('contact.form.subject_placeholder')} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('contact.form.message_label')}</label>
                  <textarea rows="6" name="message" value={form.message} onChange={handleChange} required className="w-full bg-accent border-2 border-gold/30 rounded-2xl px-6 py-5 focus:border-gold focus:bg-white focus:shadow-[0_0_15px_rgba(255,215,0,0.2)] outline-none transition-all resize-none" placeholder={t('contact.form.message_placeholder')}></textarea>
                </motion.div>
                {status.type === 'error' && (
                  <p className="text-red-400 text-sm font-medium text-center">{status.text}</p>
                )}
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ delay: 0.8 }}
                  viewport={{ once: true }}
                  type="submit" 
                  disabled={loading}
                  className="btn-primary w-full py-6 text-xl font-bold !rounded-2xl flex items-center justify-center gap-3 disabled:opacity-60"
                >
                  {loading ? <FaSpinner className="animate-spin" size={20} /> : null}
                  {loading ? 'Sending...' : t('contact.form.submit')}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Quick Inquiry */}
      <section className="section-container pt-0">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{t('contact.inquiry.heading')} <span className="text-gold-shimmer">{t('contact.inquiry.highlight')}</span></h2>
          <div className="w-24 h-1.5 bg-gold-gradient mx-auto rounded-full"></div>
          <p className="text-slate-600 mt-6 font-light max-w-2xl mx-auto">{t('contact.inquiry.desc')}</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <InquiryForm />
        </motion.div>
      </section>

      {/* Map */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="h-[600px] w-full border-t-8 border-accent"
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
      </motion.section>
    </div>
  );
};

export default Contact;
