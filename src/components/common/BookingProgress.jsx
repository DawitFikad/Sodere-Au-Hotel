import { motion } from 'framer-motion';
import { FaCheckCircle, FaCircle } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';

const getSteps = (t) => [
  { label: t('booking_progress.step1'), key: 'room' },
  { label: t('booking_progress.step2'), key: 'info' },
  { label: t('booking_progress.step3'), key: 'confirm' },
];

const BookingProgress = ({ currentStep = 'room' }) => {
  const { t } = useTranslation();
  const steps = getSteps(t);
  const currentIndex = steps.findIndex((s) => s.key === currentStep);

  return (
    <div className="flex items-center justify-center gap-0 mb-16">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        return (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: isCurrent ? 1.15 : 1,
                }}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gold-gradient text-primary'
                    : isCurrent
                    ? 'bg-gold-gradient text-primary ring-4 ring-gold/30'
                    : 'bg-primary-light/20 text-slate-400'
                }`}
              >
                {isCompleted ? <FaCheckCircle size={22} /> : <FaCircle size={18} />}
              </motion.div>
              <span
                className={`mt-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${
                  isCompleted || isCurrent ? 'text-gold-shimmer' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-0.5 mx-3 sm:mx-4 transition-colors duration-300 rounded-full ${
                  index < currentIndex ? 'bg-gold-gradient' : 'bg-primary-light/20'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BookingProgress;
