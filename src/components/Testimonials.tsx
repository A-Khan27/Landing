import { motion } from 'framer-motion';
import { Star, Quote, MessageCircle } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafiq Ahmed',
    role: 'HSC Student',
    avatar: '🧑‍🎓',
    rating: 5,
    text: 'CSCA Mastery completely changed how I prepare for exams. The recorded classes are incredibly clear, and mock tests helped me improve my score by 30%. Highly recommended!',
    highlight: 'improved my score by 30%',
  },
  {
    name: 'Fatima Noor',
    role: 'Medical Aspirant',
    avatar: '👩‍⚕️',
    rating: 5,
    text: 'The live doubt solving sessions are a game-changer. Having access to expert teachers who explain concepts in Bangla makes everything so much easier to understand.',
    highlight: 'game-changer',
  },
  {
    name: 'Tanvir Hasan',
    role: 'Engineering Student',
    avatar: '👨‍💻',
    rating: 5,
    text: 'I love the PDF notes — they are well-organized and save me hours of note-taking. The platform is smooth, modern, and works perfectly on my phone.',
    highlight: 'save me hours',
  },
  {
    name: 'Aisha Rahman',
    role: 'SSC Student',
    avatar: '👩‍🎓',
    rating: 5,
    text: 'The bundle pack is amazing value for money. Getting all subjects at ৳4000 with 12 months access is unbeatable. The quality is on par with expensive coaching centers.',
    highlight: 'unbeatable',
  },
  {
    name: 'Mahfuz Alam',
    role: 'Parent',
    avatar: '👨‍👧',
    rating: 5,
    text: 'As a parent, I appreciate the admin-controlled environment. My daughter can learn safely with quality content. The progress tracking feature keeps me informed.',
    highlight: 'learn safely with quality content',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="section-divider mb-24" />

      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-4">
            <MessageCircle className="w-3.5 h-3.5" />
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Loved by{' '}
            <span className="gradient-text">Students</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Hear from our students who transformed their learning experience with CSCA Mastery.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid glass-card glass-card-hover p-6 group cursor-default"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-lg border border-white/5">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <Quote className="w-5 h-5 text-indigo-500/30" />
                </div>
              </div>

              <StarRating rating={t.rating} />

              <p className="text-sm text-gray-400 leading-relaxed mt-3">
                "{t.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
