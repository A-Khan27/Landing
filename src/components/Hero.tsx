import { motion } from 'framer-motion';
import { Play, ArrowRight, Sparkles, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] animate-float" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-[128px] animate-float-delay" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-[128px] animate-float-delay-2" />
      
      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030712_70%)]" />

      {/* Animated particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-indigo-400/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

const languages = [
  { label: '🇧🇩 Bangla', code: 'bangla', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-500/50' },
  { label: '🇬🇧 English', code: 'english', color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 hover:border-indigo-500/50' },
  { label: '🇸🇦 Arabic', code: 'arabic', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-500/50' },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>Now Accepting New Students — Limited Seats</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-white">Master Skills.</span>
          <br />
          <span className="gradient-text">Build Your Future.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-5">
            The premium online learning platform built for results.
          </p>
          
          {/* Language badges — clickable */}
          <div className="flex items-center justify-center gap-3 flex-wrap mb-10">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => navigate(`/courses/${lang.code}`)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 cursor-pointer ${lang.color}`}
              >
                {lang.label}
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={() => navigate('/checkout')}
            className="btn-gradient group flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-semibold text-white shadow-2xl shadow-indigo-500/25"
          >
            Enroll Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#demo"
            className="btn-outline-glow group flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-semibold text-gray-300"
          >
            <Play className="w-5 h-5 text-indigo-400" />
            Watch Free Demo
          </a>
        </motion.div>

        {/* Auto-playing Video */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/10 mockup-glow">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-dark-800 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-lg bg-dark-700 text-xs text-gray-500 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  cscamastery.com
                </div>
              </div>
            </div>
            {/* Video content — promotional loop */}
            <div className="relative aspect-video bg-gradient-to-br from-dark-800 via-indigo-950/30 to-dark-800 overflow-hidden">
              {/* Animated preview content simulating a platform walkthrough */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* Floating UI elements */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-4"
                >
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                </motion.div>
                
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-white text-xl sm:text-2xl font-bold mb-2"
                >
                  CSCA Mastery Platform
                </motion.p>
                <p className="text-gray-400 text-sm sm:text-base mb-6">
                  Your gateway to structured online learning
                </p>

                {/* Animated dashboard mockup elements */}
                <div className="w-full max-w-2xl px-8">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Active Courses', val: '12', color: 'from-indigo-500/20 to-indigo-500/5' },
                      { label: 'Students', val: '2.5K+', color: 'from-cyan-500/20 to-cyan-500/5' },
                      { label: 'Completion', val: '98%', color: 'from-purple-500/20 to-purple-500/5' },
                    ].map((card, i) => (
                      <motion.div
                        key={card.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 + i * 0.2, duration: 0.5 }}
                        className={`rounded-xl bg-gradient-to-b ${card.color} border border-white/5 p-3 text-center`}
                      >
                        <div className="text-lg sm:text-xl font-bold text-white">{card.val}</div>
                        <div className="text-[10px] sm:text-xs text-gray-400">{card.label}</div>
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Animated progress bars */}
                  <div className="mt-4 space-y-2">
                    {['Physics', 'Chemistry', 'Math'].map((subject, i) => (
                      <div key={subject} className="flex items-center gap-3">
                        <span className="text-[10px] sm:text-xs text-gray-400 w-16 text-right">{subject}</span>
                        <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${[85, 72, 93][i]}%` }}
                            transition={{ delay: 1.5 + i * 0.3, duration: 1.2, ease: 'easeOut' }}
                            className={`h-full rounded-full ${['bg-indigo-500', 'bg-cyan-500', 'bg-purple-500'][i]}`}
                          />
                        </div>
                        <span className="text-[10px] sm:text-xs text-gray-500 w-8">{[85, 72, 93][i]}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Animated gradient overlay */}
              <motion.div
                animate={{
                  background: [
                    'radial-gradient(circle at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 50%)',
                    'radial-gradient(circle at 80% 50%, rgba(6,182,212,0.08) 0%, transparent 50%)',
                    'radial-gradient(circle at 50% 80%, rgba(139,92,246,0.08) 0%, transparent 50%)',
                    'radial-gradient(circle at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 50%)',
                  ],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-3 max-w-lg mx-auto gap-8"
        >
          {[
            { icon: Users, value: '2,500+', label: 'Students' },
            { icon: BookOpen, value: '50+', label: 'Courses' },
            { icon: Sparkles, value: '98%', label: 'Success Rate' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  );
}
