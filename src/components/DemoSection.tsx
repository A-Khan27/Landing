import { motion } from 'framer-motion';
import { Play, Clock, BookOpen, Star, Gift } from 'lucide-react';

const demoCourses = [
  {
    title: 'Physics — Mechanics Masterclass',
    instructor: 'Dr. Karim Ahmed',
    duration: '45 min',
    lessons: '12 Lessons',
    rating: '4.9',
    tag: 'Most Popular',
    gradient: 'from-indigo-600 to-blue-500',
  },
  {
    title: 'Chemistry — Organic Foundations',
    instructor: 'Prof. Sarah Rahman',
    duration: '38 min',
    lessons: '10 Lessons',
    rating: '4.8',
    tag: 'New',
    gradient: 'from-cyan-600 to-teal-500',
  },
  {
    title: 'Mathematics — Calculus Deep Dive',
    instructor: 'Dr. Hasan Ali',
    duration: '52 min',
    lessons: '15 Lessons',
    rating: '4.9',
    tag: 'Trending',
    gradient: 'from-purple-600 to-violet-500',
  },
];

export default function DemoSection() {
  return (
    <section id="demo" className="relative py-24 lg:py-32">
      <div className="section-divider mb-24" />

      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-600/8 rounded-full blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-4">
            <Gift className="w-3.5 h-3.5" />
            Free Demo Classes
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Try Before You{' '}
            <span className="gradient-text">Commit</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Watch free demo classes and experience the quality of our teaching before enrolling.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {demoCourses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group glass-card glass-card-hover overflow-hidden cursor-pointer"
            >
              {/* Video thumbnail */}
              <div className={`relative aspect-video bg-gradient-to-br ${course.gradient} overflow-hidden`}>
                <div className="absolute inset-0 bg-black/30" />
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 transition-colors"
                  >
                    <Play className="w-7 h-7 text-white ml-1" />
                  </motion.div>
                </div>
                {/* Free badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-emerald-500/90 text-white text-xs font-bold">
                  FREE
                </div>
                {/* Tag */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-md text-white text-xs">
                  {course.tag}
                </div>
                {/* Duration */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/50 backdrop-blur-md">
                  <Clock className="w-3 h-3 text-gray-300" />
                  <span className="text-xs text-gray-300">{course.duration}</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{course.instructor}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <BookOpen className="w-3.5 h-3.5" />
                      {course.lessons}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {course.rating}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <a
            href="#"
            className="btn-outline-glow inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-semibold text-gray-300"
          >
            <Play className="w-4 h-4 text-indigo-400" />
            Watch Demo Class
          </a>
        </motion.div>
      </div>
    </section>
  );
}
