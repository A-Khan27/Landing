import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  GraduationCap,
  Check,
  ShieldCheck,
  Lock,
  Sparkles,
  BookOpen,
  Clock,
  Star,
  User,
  Phone,
  Mail,
  ChevronDown,
} from 'lucide-react';

const courses = [
  {
    id: 'physics',
    name: 'Physics',
    instructor: 'Dr. Karim Ahmed',
    lessons: 42,
    hours: 36,
    rating: 4.9,
    price: 2500,
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    instructor: 'Prof. Sarah Rahman',
    lessons: 38,
    hours: 32,
    rating: 4.8,
    price: 2500,
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    id: 'math',
    name: 'Mathematics',
    instructor: 'Dr. Hasan Ali',
    lessons: 50,
    hours: 44,
    rating: 4.9,
    price: 2500,
    gradient: 'from-purple-500 to-violet-500',
  },
  {
    id: 'biology',
    name: 'Biology',
    instructor: 'Dr. Nadia Khan',
    lessons: 35,
    hours: 28,
    rating: 4.7,
    price: 2500,
    gradient: 'from-emerald-500 to-green-500',
  },
  {
    id: 'english',
    name: 'English',
    instructor: 'Prof. Ayesha Siddika',
    lessons: 30,
    hours: 24,
    rating: 4.8,
    price: 2500,
    gradient: 'from-pink-500 to-rose-500',
  },
];

const bundlePlan = {
  id: 'bundle',
  name: 'All Subjects Bundle',
  price: 4000,
  originalPrice: 12500,
  description: 'All 5 subjects • 12 months access • Priority support',
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedPlan = searchParams.get('plan');

  const [selectedCourses, setSelectedCourses] = useState<string[]>(
    preselectedPlan === 'bundle' ? ['bundle'] : []
  );
  const [isBundle, setIsBundle] = useState(preselectedPlan === 'bundle');
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [courseListOpen, setCourseListOpen] = useState(true);

  const toggleCourse = (courseId: string) => {
    if (isBundle) return;
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const toggleBundle = () => {
    if (isBundle) {
      setIsBundle(false);
      setSelectedCourses([]);
    } else {
      setIsBundle(true);
      setSelectedCourses(['bundle']);
    }
  };

  const totalPrice = isBundle
    ? bundlePlan.price
    : selectedCourses.length * 2500;

  const hasSelection = isBundle || selectedCourses.length > 0;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required';
    else if (!/^01[3-9]\d{8}$/.test(formData.mobile.replace(/[\s-]/g, '')))
      newErrors.mobile = 'Enter a valid BD mobile number';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Enter a valid email address';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && hasSelection) {
      setStep(2);
    } else if (step === 2 && validateForm()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-dark-900 text-gray-200 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-emerald-400" />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-3">Enrollment Submitted!</h2>
          <p className="text-gray-400 mb-2">
            Thank you, <span className="text-white font-medium">{formData.name}</span>!
          </p>
          <p className="text-gray-500 text-sm mb-8">
            We've received your enrollment request. Our team will contact you at{' '}
            <span className="text-indigo-400">{formData.mobile}</span> with payment instructions shortly.
          </p>
          <div className="glass-card p-5 mb-8 text-left">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Plan</span>
                <span className="text-white">{isBundle ? 'All Subjects Bundle' : `${selectedCourses.length} Subject(s)`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Email</span>
                <span className="text-white">{formData.email}</span>
              </div>
              <div className="border-t border-white/5 pt-2 mt-2 flex justify-between">
                <span className="text-gray-400 font-medium">Total</span>
                <span className="text-white font-bold">৳{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate('/')}
            className="btn-gradient px-8 py-3 rounded-xl text-sm font-semibold text-white"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 text-gray-200">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[128px]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
      </div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5 bg-dark-900/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => (step === 2 ? setStep(1) : navigate('/'))}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 2 ? 'Back to courses' : 'Back to home'}
          </button>
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold">
              <span className="text-white">CSCA</span>
              <span className="gradient-text ml-1">Mastery</span>
            </span>
          </a>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Lock className="w-3.5 h-3.5" />
            Secure
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex items-center justify-center gap-4 mb-8">
          {[
            { num: 1, label: 'Select Course' },
            { num: 2, label: 'Your Details' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-3">
              {i > 0 && (
                <div className={`w-12 h-[2px] rounded-full transition-colors ${step >= s.num ? 'bg-indigo-500' : 'bg-white/10'}`} />
              )}
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step >= s.num
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/5 text-gray-500 border border-white/10'
                  }`}
                >
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-sm font-medium hidden sm:inline ${step >= s.num ? 'text-white' : 'text-gray-500'}`}>
                  {s.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Course Selection */}
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-white mb-2">Choose Your Course</h2>
                  <p className="text-gray-400 text-sm mb-6">Select individual subjects or grab the best value bundle.</p>

                  {/* Bundle Option */}
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    onClick={toggleBundle}
                    className={`relative cursor-pointer rounded-2xl border p-5 mb-6 transition-all duration-300 ${
                      isBundle
                        ? 'border-indigo-500/50 bg-indigo-500/10 ring-1 ring-indigo-500/20 shadow-lg shadow-indigo-500/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent rounded-t-2xl" />
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Sparkles className="w-4 h-4 text-amber-400" />
                          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Best Value — Save 68%</span>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">{bundlePlan.name}</h3>
                        <p className="text-sm text-gray-400">{bundlePlan.description}</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-xs text-gray-500 line-through">৳{bundlePlan.originalPrice.toLocaleString()}</div>
                        <div className="text-2xl font-extrabold text-white">৳{bundlePlan.price.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className={`absolute top-5 right-5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isBundle ? 'border-indigo-400 bg-indigo-500' : 'border-white/20'
                    }`}>
                      {isBundle && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </motion.div>

                  {/* Divider */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 h-px bg-white/5" />
                    <span className="text-xs text-gray-500 font-medium">OR SELECT INDIVIDUAL SUBJECTS</span>
                    <div className="flex-1 h-px bg-white/5" />
                  </div>

                  {/* Individual courses */}
                  <button
                    onClick={() => setCourseListOpen(!courseListOpen)}
                    className="w-full flex items-center justify-between mb-4 text-left"
                  >
                    <span className="text-sm font-medium text-gray-300">Individual Subjects — ৳2,500 each</span>
                    <motion.div animate={{ rotate: courseListOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown className="w-4 h-4 text-gray-500" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {courseListOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3">
                          {courses.map((course) => (
                            <motion.div
                              key={course.id}
                              whileHover={{ scale: 1.01 }}
                              onClick={() => toggleCourse(course.id)}
                              className={`relative cursor-pointer rounded-xl border p-4 transition-all duration-300 ${
                                isBundle
                                  ? 'border-white/5 bg-white/[0.01] opacity-40 pointer-events-none'
                                  : selectedCourses.includes(course.id)
                                  ? 'border-indigo-500/40 bg-indigo-500/5 ring-1 ring-indigo-500/15'
                                  : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                              }`}
                            >
                              <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.gradient} flex items-center justify-center opacity-80`}>
                                  <BookOpen className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-white">{course.name}</h4>
                                  <div className="flex items-center gap-3 mt-0.5">
                                    <span className="text-xs text-gray-500">{course.instructor}</span>
                                    <span className="text-xs text-gray-600">•</span>
                                    <span className="flex items-center gap-1 text-xs text-gray-500">
                                      <Clock className="w-3 h-3" />
                                      {course.hours}h
                                    </span>
                                    <span className="flex items-center gap-1 text-xs text-amber-400">
                                      <Star className="w-3 h-3 fill-amber-400" />
                                      {course.rating}
                                    </span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-bold text-white">৳2,500</div>
                                </div>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                  selectedCourses.includes(course.id) ? 'border-indigo-400 bg-indigo-500' : 'border-white/20'
                                }`}>
                                  {selectedCourses.includes(course.id) && <Check className="w-3 h-3 text-white" />}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-1">
                  <div className="sticky top-24">
                    <div className="glass-card p-6">
                      <h3 className="text-sm font-semibold text-white mb-4">Order Summary</h3>
                      {hasSelection ? (
                        <>
                          <div className="space-y-3 mb-4">
                            {isBundle ? (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-400">All Subjects Bundle</span>
                                <span className="text-white font-medium">৳{bundlePlan.price.toLocaleString()}</span>
                              </div>
                            ) : (
                              selectedCourses.map((id) => {
                                const c = courses.find((c) => c.id === id);
                                return c ? (
                                  <div key={id} className="flex justify-between text-sm">
                                    <span className="text-gray-400">{c.name}</span>
                                    <span className="text-white font-medium">৳2,500</span>
                                  </div>
                                ) : null;
                              })
                            )}
                          </div>
                          <div className="border-t border-white/5 pt-4 mb-6">
                            <div className="flex justify-between">
                              <span className="text-sm font-semibold text-white">Total</span>
                              <span className="text-xl font-extrabold text-white">৳{totalPrice.toLocaleString()}</span>
                            </div>
                            {isBundle && (
                              <p className="text-xs text-emerald-400 mt-1">You save ৳{(bundlePlan.originalPrice - bundlePlan.price).toLocaleString()}!</p>
                            )}
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-gray-500 mb-6">Select a course or bundle to continue.</p>
                      )}
                      <button
                        onClick={handleNext}
                        disabled={!hasSelection}
                        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                          hasSelection
                            ? 'btn-gradient text-white shadow-lg shadow-indigo-500/20'
                            : 'bg-white/5 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        Continue
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </button>
                      <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-gray-500">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Secure checkout
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-white mb-2">Your Details</h2>
                  <p className="text-gray-400 text-sm mb-8">Fill in your information to complete enrollment.</p>

                  <div className="space-y-5">
                    {/* Name */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                        <User className="w-4 h-4 text-indigo-400" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all ${
                          errors.name ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                    </div>

                    {/* Mobile */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                        <Phone className="w-4 h-4 text-indigo-400" />
                        Mobile Number
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">+880</span>
                        <input
                          type="tel"
                          placeholder="01XXXXXXXXX"
                          value={formData.mobile}
                          onChange={(e) => {
                            setFormData({ ...formData, mobile: e.target.value });
                            if (errors.mobile) setErrors({ ...errors, mobile: '' });
                          }}
                          className={`w-full pl-16 pr-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all ${
                            errors.mobile ? 'border-red-500/50' : 'border-white/10'
                          }`}
                        />
                      </div>
                      {errors.mobile && <p className="text-xs text-red-400 mt-1">{errors.mobile}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                        <Mail className="w-4 h-4 text-indigo-400" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all ${
                          errors.email ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="mt-8 glass-card p-4 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-300 font-medium">Secure & Private</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Your information is encrypted and never shared. After submission, our team will contact you with payment instructions via bKash, Nagad, or Stripe.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-1">
                  <div className="sticky top-24">
                    <div className="glass-card p-6">
                      <h3 className="text-sm font-semibold text-white mb-4">Order Summary</h3>
                      <div className="space-y-3 mb-4">
                        {isBundle ? (
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">All Subjects Bundle</span>
                            <span className="text-white font-medium">৳{bundlePlan.price.toLocaleString()}</span>
                          </div>
                        ) : (
                          selectedCourses.map((id) => {
                            const c = courses.find((c) => c.id === id);
                            return c ? (
                              <div key={id} className="flex justify-between text-sm">
                                <span className="text-gray-400">{c.name}</span>
                                <span className="text-white font-medium">৳2,500</span>
                              </div>
                            ) : null;
                          })
                        )}
                      </div>
                      <div className="border-t border-white/5 pt-4 mb-6">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-white">Total</span>
                          <span className="text-xl font-extrabold text-white">৳{totalPrice.toLocaleString()}</span>
                        </div>
                        {isBundle && (
                          <p className="text-xs text-emerald-400 mt-1">You save ৳{(bundlePlan.originalPrice - bundlePlan.price).toLocaleString()}!</p>
                        )}
                      </div>
                      <button
                        onClick={handleNext}
                        className="w-full btn-gradient flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold text-white shadow-lg shadow-indigo-500/20"
                      >
                        <Lock className="w-4 h-4" />
                        Complete Enrollment
                      </button>
                      <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-gray-500">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        256-bit SSL Encryption
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
