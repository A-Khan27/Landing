import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How do I access the courses after payment?',
    answer: 'Once your payment is confirmed (usually within 1-2 minutes), you will receive instant access to all purchased course materials. Simply log in to your dashboard and start learning immediately. For bKash/Nagad payments, access is granted automatically.',
  },
  {
    question: 'Can I watch the demo classes for free?',
    answer: 'Yes! We offer free demo classes for every course so you can experience the quality of our teaching before making any purchase. No payment or credit card information is required to access demo content.',
  },
  {
    question: 'What payment methods do you support?',
    answer: 'We currently support bKash, Nagad, and Stripe (for international cards including Visa, Mastercard, Apple Pay, and Google Pay). All transactions are secured with 256-bit SSL encryption.',
  },
  {
    question: 'How long do I have access to the courses?',
    answer: 'The Per Subject plan gives you 6 months of access, while the Bundle Pack provides 12 months of full access to all subjects. During this period, you can watch the content as many times as you want.',
  },
  {
    question: 'Is there a refund policy?',
    answer: 'Yes, we offer a 3-day money-back guarantee. If you are not satisfied with the course quality within 3 days of purchase, contact our support team for a full refund — no questions asked.',
  },
  {
    question: 'Can I access courses on my mobile phone?',
    answer: 'Absolutely! CSCA Mastery is fully responsive and works seamlessly on all devices — smartphones, tablets, laptops, and desktops. You can learn on the go, anytime and anywhere.',
  },
  {
    question: 'Are the classes available in Bangla?',
    answer: 'Yes! Our courses are available in Bangla, English, and Arabic. You can choose your preferred language when browsing courses. Most of our local courses are taught in clear, easy-to-understand Bangla.',
  },
  {
    question: 'How do live doubt solving sessions work?',
    answer: 'We schedule regular live sessions where you can join and ask questions directly to our expert instructors. Sessions are interactive and you get personalized help. Recordings are also available if you miss a session.',
  },
];

function FAQItem({ faq, isOpen, onClick }: { faq: typeof faqs[0]; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="text-sm font-medium text-white pr-4">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-indigo-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/5 pt-4">
              <p className="text-sm text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="section-divider mb-24" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-[180px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Got questions? We've got answers. Find everything you need to know below.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
