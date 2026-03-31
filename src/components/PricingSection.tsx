import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const plans = [
  {
    name: 'Per Subject',
    price: '2,500',
    period: 'per subject',
    description: 'Perfect for students who want to focus on a specific subject.',
    features: [
      'Full course access for 1 subject',
      'Recorded video lectures',
      'PDF study notes',
      'Mock tests & quizzes',
      'Doubt solving sessions',
      '6 months access',
    ],
    cta: 'Get Started',
    popular: false,
    gradient: 'from-indigo-500/10 to-transparent',
    borderColor: 'border-white/5',
    planQuery: 'single',
  },
  {
    name: 'Bundle Pack',
    price: '4,000',
    period: 'all subjects',
    description: 'Best value! Get access to all subjects at a discounted price.',
    features: [
      'All subjects included',
      'Recorded video lectures',
      'PDF study notes',
      'Mock tests & quizzes',
      'Live doubt solving',
      '12 months access',
      'Certificate of completion',
      'Priority support',
    ],
    cta: 'Get Best Value',
    popular: true,
    gradient: 'from-indigo-600/20 to-purple-600/10',
    borderColor: 'border-indigo-500/30',
    planQuery: 'bundle',
  },
];

export default function PricingSection() {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="section-divider mb-24" />

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-indigo-600/5 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-4">
            <Crown className="w-3.5 h-3.5" />
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            No hidden fees. Choose the plan that works best for you and start learning today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative rounded-2xl border ${plan.borderColor} bg-gradient-to-b ${plan.gradient} backdrop-blur-xl overflow-hidden ${
                plan.popular ? 'ring-1 ring-indigo-500/30' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              )}

              <div className="p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{plan.description}</p>
                  </div>
                  {plan.popular && (
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 text-xs font-medium">
                      <Sparkles className="w-3 h-3" />
                      Best Value
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm text-gray-500">৳</span>
                    <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{plan.period}</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => navigate(`/checkout?plan=${plan.planQuery}`)}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'btn-gradient text-white shadow-xl shadow-indigo-500/20'
                      : 'btn-outline-glow text-gray-300'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Money-back guarantee */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-gray-500 mt-8"
        >
          💰 3-day money-back guarantee · No questions asked · Cancel anytime
        </motion.p>
      </div>
    </section>
  );
}
