import { motion } from 'framer-motion';
import { MonitorPlay, Video, FileText, ClipboardCheck, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: MonitorPlay,
    title: 'Recorded Classes',
    description: 'Access high-quality recorded lectures anytime, anywhere. Learn at your own pace with HD video content.',
    gradient: 'from-indigo-500 to-blue-500',
    glow: 'group-hover:shadow-indigo-500/20',
  },
  {
    icon: Video,
    title: 'Live Doubt Solving',
    description: 'Get your doubts resolved in real-time with expert instructors through live interactive sessions.',
    gradient: 'from-cyan-500 to-teal-500',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  {
    icon: ClipboardCheck,
    title: 'Mock Tests',
    description: 'Practice with comprehensive mock tests designed to simulate real exam conditions and boost confidence.',
    gradient: 'from-purple-500 to-violet-500',
    glow: 'group-hover:shadow-purple-500/20',
  },
  {
    icon: FileText,
    title: 'PDF Notes',
    description: 'Download comprehensive PDF study materials and notes crafted by top educators for quick revision.',
    gradient: 'from-pink-500 to-rose-500',
    glow: 'group-hover:shadow-pink-500/20',
  },
  {
    icon: Shield,
    title: 'Admin Controlled System',
    description: 'Fully managed platform with advanced admin controls ensuring quality content and smooth operations.',
    gradient: 'from-amber-500 to-orange-500',
    glow: 'group-hover:shadow-amber-500/20',
  },
  {
    icon: Zap,
    title: 'Instant Course Access',
    description: 'Get immediate access to all course materials right after payment. No waiting, start learning instantly.',
    gradient: 'from-emerald-500 to-green-500',
    glow: 'group-hover:shadow-emerald-500/20',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="section-divider mb-24" />

      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium mb-4">
            <Zap className="w-3.5 h-3.5" />
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything to{' '}
            <span className="gradient-text">Accelerate Learning</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Our platform is packed with powerful features to provide the best online learning experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group glass-card glass-card-hover p-6 lg:p-8 cursor-default transition-all duration-500 ${feature.glow} hover:shadow-2xl`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} bg-opacity-10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                style={{ background: `linear-gradient(135deg, var(--tw-gradient-from) / 0.15, var(--tw-gradient-to) / 0.05)` }}
              >
                <feature.icon className="w-6 h-6 text-gray-200" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
