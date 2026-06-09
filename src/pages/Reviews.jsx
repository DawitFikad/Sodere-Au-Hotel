import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaUserCircle, FaFilter, FaTimes } from 'react-icons/fa';
import { useTranslation } from '../context/LanguageContext';
import { getReviews, getOverallRating, getRatingDistribution, addReview } from '../data/reviews';

const Reviews = () => {
  const { t } = useTranslation();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState({ average: 0, count: 0 });
  const [distribution, setDistribution] = useState({});
  const [filter, setFilter] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', rating: 5, text: '' });
  const [submitted, setSubmitted] = useState(false);

  const load = () => {
    setReviews(getReviews());
    setRating(getOverallRating());
    setDistribution(getRatingDistribution());
  };

  useEffect(() => { load(); }, []);

  const filtered = filter ? reviews.filter((r) => r.rating === filter) : reviews;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    addReview({ name: form.name.trim(), rating: form.rating, text: form.text.trim() });
    setForm({ name: '', rating: 5, text: '' });
    setSubmitted(true);
    load();
    setTimeout(() => { setSubmitted(false); setShowForm(false); }, 2000);
  };

  const renderStars = (n) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <FaStar key={i} className={i <= n ? 'text-gold-24k drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]' : 'text-slate-300'} size={16} />
      ))}
    </div>
  );

  return (
    <div className="pt-24 bg-white">
      <section className="bg-primary text-white py-32 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src="/night view sodere 2.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </motion.div>
        <div className="section-container relative z-10 text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]"
          >
            {t('reviews.header.heading')} <span className="text-gold-shimmer">{t('reviews.header.highlight')}</span>
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1.5 bg-gold-gradient mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.5)]"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-gold-24k uppercase tracking-[0.5em] font-bold text-sm drop-shadow-md"
          >
            {t('reviews.header.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="section-container">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <div className="bg-accent p-10 rounded-3xl sticky top-32 shadow-xl border border-slate-100">
              <div className="text-center mb-10">
                <span className="text-6xl font-bold text-primary">{rating.average}</span>
                <div className="flex justify-center my-3">
                  {renderStars(Math.round(Number(rating.average)))}
                </div>
                <p className="text-slate-500 font-light">{rating.count} {t('reviews.reviews_label')}</p>
              </div>

              <div className="space-y-3 mb-10">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = distribution[star] || 0;
                  const pct = rating.count ? (count / rating.count) * 100 : 0;
                  return (
                    <button
                      key={star}
                      onClick={() => setFilter(filter === star ? 0 : star)}
                      className={`flex items-center gap-3 w-full text-left p-2 rounded-xl transition-all ${filter === star ? 'bg-secondary/10' : 'hover:bg-white'}`}
                    >
                      <span className="text-sm font-bold text-slate-600 w-4">{star}</span>
                      <FaStar size={14} className="text-secondary flex-shrink-0" />
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-secondary rounded-full transition-all" style={{ width: `${pct}%` }}></div>
                      </div>
                      <span className="text-sm text-slate-500 w-8 text-right">{count}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setShowForm(!showForm)}
                className="btn-primary w-full py-5 text-lg font-bold !rounded-2xl"
              >
                {showForm ? t('reviews.cancel') : t('reviews.write')}
              </button>
            </div>
          </div>

          <div className="lg:w-2/3">
            {filter > 0 && (
              <div className="flex items-center gap-3 mb-10 text-slate-600">
                <FaFilter size={14} />
                <span className="font-medium">{t('reviews.filter_label')} {filter} {t('reviews.star_reviews')}</span>
                <button onClick={() => setFilter(0)} className="text-secondary hover:text-gold-light transition-colors">
                  <FaTimes size={16} />
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {showForm && !submitted && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-12"
                >
                  <form onSubmit={handleSubmit} className="bg-accent p-10 rounded-3xl shadow-xl border border-slate-100">
                    <h3 className="text-2xl font-bold mb-8">{t('reviews.form.heading')}</h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('reviews.form.name_label')}</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-white border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary outline-none transition-all"
                          placeholder={t('reviews.form.name_placeholder')}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('reviews.form.rating_label')}</label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setForm({ ...form, rating: star })}
                              className={`p-2 rounded-xl transition-all ${form.rating >= star ? 'text-secondary scale-110' : 'text-slate-300'}`}
                            >
                              <FaStar size={32} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{t('reviews.form.review_label')}</label>
                        <textarea
                          required
                          rows="5"
                          value={form.text}
                          onChange={(e) => setForm({ ...form, text: e.target.value })}
                          className="w-full bg-white border-2 border-transparent rounded-2xl px-6 py-4 focus:border-secondary outline-none transition-all resize-none"
                          placeholder={t('reviews.form.review_placeholder')}
                        ></textarea>
                      </div>
                      <button type="submit" className="btn-primary w-full py-5 text-lg font-bold !rounded-2xl">{t('reviews.form.submit')}</button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-primary rounded-3xl p-12 text-center mb-12 shadow-xl"
              >
                <p className="text-secondary text-2xl font-bold mb-2">{t('reviews.thanks.heading')}</p>
                <p className="text-slate-300 font-light">{t('reviews.thanks.message')}</p>
              </motion.div>
            )}

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-slate-400 text-xl font-light">{t('reviews.no_results')}</p>
              </div>
            ) : (
              <div className="space-y-8">
                {filtered.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-accent p-8 rounded-3xl shadow-xl border border-slate-100"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-secondary text-2xl flex-shrink-0 shadow-lg">
                        <FaUserCircle size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-primary text-lg">{review.name}</h4>
                          <span className="text-sm text-slate-400 font-light">{review.date}</span>
                        </div>
                        {renderStars(review.rating)}
                        <p className="text-slate-600 mt-4 font-light leading-relaxed">{review.text}</p>
                        {review.source && (
                          <p className="text-xs text-slate-400 mt-3 font-medium">— {review.source}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
