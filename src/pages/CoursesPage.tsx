import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  BookOpen,
  Clock,
  Star,
  Users,
  Play,
  Gift,
} from 'lucide-react';

const languageData: Record<string, { name: string; flag: string; color: string; gradient: string }> = {
  bangla: { name: 'Bangla', flag: '🇧🇩', color: 'text-cyan-400', gradient: 'from-cyan-500 to-teal-500' },
  english: { name: 'English', flag: '🇬🇧', color: 'text-indigo-400', gradient: 'from-indigo-500 to-blue-500' },
  arabic: { name: 'Arabic', flag: '🇸🇦', color: 'text-purple-400', gradient: 'from-purple-500 to-violet-500' },
};

const coursesByLanguage: Record<string, Array<{
  id: string;
  title: string;
  instructor: string;
  lessons: number;
  hours: number;
  students: number;
  rating: number;
  level: string;
  hasDemo: boolean;
  gradient: string;
}>> = {
  bangla: [
    { id: 'phy-bn', title: 'পদার্থবিজ্ঞান — সম্পূর্ণ কোর্স', instructor: 'ড. করিম আহমেদ', lessons: 42, hours: 36, students: 850, rating: 4.9, level: 'HSC', hasDemo: true, gradient: 'from-indigo-500 to-blue-500' },
    { id: 'chem-bn', title: 'রসায়ন — মৌলিক থেকে উচ্চতর', instructor: 'প্রফেসর সারা রহমান', lessons: 38, hours: 32, students: 720, rating: 4.8, level: 'HSC', hasDemo: true, gradient: 'from-cyan-500 to-teal-500' },
    { id: 'math-bn', title: 'গণিত — ক্যালকুলাস ও বীজগণিত', instructor: 'ড. হাসান আলী', lessons: 50, hours: 44, students: 960, rating: 4.9, level: 'HSC', hasDemo: true, gradient: 'from-purple-500 to-violet-500' },
    { id: 'bio-bn', title: 'জীববিজ্ঞান — সম্পূর্ণ গাইড', instructor: 'ড. নাদিয়া খান', lessons: 35, hours: 28, students: 540, rating: 4.7, level: 'HSC', hasDemo: false, gradient: 'from-emerald-500 to-green-500' },
    { id: 'eng-bn', title: 'ইংরেজি — গ্রামার ও কম্পোজিশন', instructor: 'প্রফেসর আয়েশা সিদ্দিকা', lessons: 30, hours: 24, students: 680, rating: 4.8, level: 'HSC/SSC', hasDemo: true, gradient: 'from-pink-500 to-rose-500' },
    { id: 'ict-bn', title: 'তথ্য ও যোগাযোগ প্রযুক্তি', instructor: 'ইঞ্জি. তানভীর', lessons: 28, hours: 22, students: 420, rating: 4.6, level: 'HSC', hasDemo: false, gradient: 'from-amber-500 to-orange-500' },
  ],
  english: [
    { id: 'phy-en', title: 'Physics — Complete Masterclass', instructor: 'Dr. Karim Ahmed', lessons: 42, hours: 36, students: 850, rating: 4.9, level: 'Advanced', hasDemo: true, gradient: 'from-indigo-500 to-blue-500' },
    { id: 'chem-en', title: 'Chemistry — Organic & Inorganic', instructor: 'Prof. Sarah Rahman', lessons: 38, hours: 32, students: 720, rating: 4.8, level: 'Intermediate', hasDemo: true, gradient: 'from-cyan-500 to-teal-500' },
    { id: 'math-en', title: 'Mathematics — Calculus Deep Dive', instructor: 'Dr. Hasan Ali', lessons: 50, hours: 44, students: 960, rating: 4.9, level: 'Advanced', hasDemo: true, gradient: 'from-purple-500 to-violet-500' },
    { id: 'bio-en', title: 'Biology — Cell to Systems', instructor: 'Dr. Nadia Khan', lessons: 35, hours: 28, students: 540, rating: 4.7, level: 'Intermediate', hasDemo: false, gradient: 'from-emerald-500 to-green-500' },
    { id: 'cs-en', title: 'Computer Science Fundamentals', instructor: 'Eng. Tanvir Hasan', lessons: 45, hours: 38, students: 380, rating: 4.8, level: 'Beginner', hasDemo: true, gradient: 'from-amber-500 to-orange-500' },
  ],
  arabic: [
    { id: 'quran-ar', title: 'تلاوة القرآن الكريم — المستوى الأساسي', instructor: 'الشيخ أحمد يوسف', lessons: 30, hours: 25, students: 620, rating: 4.9, level: 'Beginner', hasDemo: true, gradient: 'from-emerald-500 to-teal-500' },
    { id: 'arabic-ar', title: 'اللغة العربية — قواعد النحو والصرف', instructor: 'أ. فاطمة نور', lessons: 35, hours: 28, students: 480, rating: 4.8, level: 'Intermediate', hasDemo: true, gradient: 'from-indigo-500 to-blue-500' },
    { id: 'islamic-ar', title: 'الدراسات الإسلامية', instructor: 'د. محمد حسن', lessons: 25, hours: 20, students: 350, rating: 4.7, level: 'All Levels', hasDemo: false, gradient: 'from-purple-500 to-violet-500' },
    { id: 'fiqh-ar', title: 'الفقه الإسلامي — دورة شاملة', instructor: 'الشيخ عبدالله', lessons: 40, hours: 34, students: 290, rating: 4.8, level: 'Advanced', hasDemo: true, gradient: 'from-amber-500 to-orange-500' },
  ],
};

export default function CoursesPage() {
  const { language } = useParams<{ language: string }>();
  const navigate = useNavigate();
  const lang = languageData[language || ''] || languageData.bangla;
  const courses = coursesByLanguage[language || ''] || coursesByLanguage.bangla;

  return (
    <div className="min-h-screen bg-dark-900 text-gray-200">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[128px]" />
        <div className="absolute inset-0 bg-grid opacity-20" />
      </div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5 bg-dark-900/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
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
          <button
            onClick={() => navigate('/checkout')}
            className="btn-gradient px-4 py-2 rounded-lg text-xs font-semibold text-white"
          >
            Enroll Now
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="relative z-10 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-5xl mb-4">{lang.flag}</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Courses in <span className={lang.color}>{lang.name}</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto mb-6">
            Browse all available courses taught in {lang.name}. High-quality content curated by expert instructors.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              {courses.length} Courses
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-cyan-400" />
              {courses.reduce((s, c) => s + c.students, 0).toLocaleString()}+ Students
            </span>
          </div>
        </motion.div>
      </div>

      {/* Course Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group glass-card glass-card-hover overflow-hidden"
            >
              {/* Thumbnail */}
              <div className={`relative h-40 bg-gradient-to-br ${course.gradient} overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white ml-0.5" />
                  </div>
                </div>
                {course.hasDemo && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/90 text-white text-xs font-bold">
                    <Gift className="w-3 h-3" />
                    Free Demo
                  </div>
                )}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/40 backdrop-blur-md text-white text-xs">
                  {course.level}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{course.instructor}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {course.lessons} Lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.hours}h
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {course.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Users className="w-3.5 h-3.5" />
                    {course.students}+ enrolled
                  </div>
                  <button
                    onClick={() => navigate('/checkout')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 text-xs font-medium hover:bg-indigo-500/25 transition-colors"
                  >
                    Enroll
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bundle CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <div className="relative glass-card overflow-hidden p-8 sm:p-10 text-center">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Get All Courses for <span className="gradient-text">৳4,000</span>
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Save 68% with the Bundle Pack — All subjects, 12 months access, priority support
            </p>
            <button
              onClick={() => navigate('/checkout?plan=bundle')}
              className="btn-gradient inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white"
            >
              Get Bundle Deal
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
