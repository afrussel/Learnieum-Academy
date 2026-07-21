import React, { useState } from 'react';
import { CourseCard } from '../components/CourseCard';
import { CategoryCard } from '../components/CategoryCard';
import { CATEGORIES, COURSES, FAQS, OFFICIAL_INFO } from '../data/coursesData';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Briefcase,
  Users,
  Building2,
  Award,
  Code,
  FolderGit2,
  Compass,
  Zap,
  ChevronDown,
  ShieldCheck,
  Send,
  UserCheck,
  Calendar,
  Layers,
  Phone
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string, params?: { courseId?: string; categorySlug?: string }) => void;
  onOpenEnquiry: (courseTitle?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenEnquiry }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  return (
    <div className="space-y-20 pb-16">
      {/* SECTION 3: Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B1F4D] via-[#0D255C] to-[#0A1330] text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Background Subtle Gradient Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column Copy */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F0A93A] text-xs font-semibold">
                <Sparkles className="w-4 h-4 text-[#F0A93A]" />
                Official Academy Tagline: "{OFFICIAL_INFO.tagline}"
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-[1.15]">
                Learn Practical Skills.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">
                  Build Future-Ready
                </span>{' '}
                Careers.
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {OFFICIAL_INFO.introText}
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('courses')}
                  className="px-7 py-3.5 bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold text-sm rounded-full shadow-lg hover:shadow-blue-500/25 transition-all flex items-center gap-2 group"
                >
                  Explore 127+ Courses
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('corporate-training')}
                  className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 backdrop-blur-sm transition-colors"
                >
                  Request Corporate Training
                </button>
              </div>

              {/* Quick Badge Stats */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-xs text-slate-300">
                <div>
                  <div className="text-xl font-bold font-serif text-white">12</div>
                  <div className="text-[11px] text-slate-400">Specialized Categories</div>
                </div>
                <div>
                  <div className="text-xl font-bold font-serif text-white">127+</div>
                  <div className="text-[11px] text-slate-400">Hands-on Courses</div>
                </div>
                <div>
                  <div className="text-xl font-bold font-serif text-white">6</div>
                  <div className="text-[11px] text-slate-400">Flexible Delivery Modes</div>
                </div>
              </div>
            </div>

            {/* Right Column Illustration Card Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-gradient-to-b from-white/10 to-white/5 border border-white/15 backdrop-blur-md rounded-3xl p-6 shadow-2xl space-y-5">
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center font-bold text-white text-lg">
                      L
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Learnieum Academy</div>
                      <div className="text-[10px] text-slate-300">Dhaka, Bangladesh</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full border border-emerald-500/30">
                    Live Enrollment
                  </span>
                </div>

                {/* Featured Track Cards Collage */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 flex items-center gap-3 text-xs text-white">
                    <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">GenAI & RAG Development</div>
                      <div className="text-[11px] text-slate-300">Next Batch: Onsite / Live Online</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 flex items-center gap-3 text-xs text-white">
                    <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Software QA & Playwright</div>
                      <div className="text-[11px] text-slate-300">Bootcamp Format</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 flex items-center gap-3 text-xs text-white">
                    <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Verified Certification</div>
                      <div className="text-[11px] text-slate-300">Official Industry Credential</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenEnquiry()}
                  className="w-full py-3 bg-[#F0A93A] hover:bg-amber-500 text-[#0B1F4D] font-bold text-xs rounded-xl shadow-md transition-all text-center"
                >
                  Join Upcoming Batch
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Trust Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF1FF] text-[#3B82F6] flex items-center justify-center flex-shrink-0">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#0B1F4D] text-sm">Practical Real Projects</h3>
              <p className="text-xs text-slate-600">Build portfolio-worthy code & case studies.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2 border-y md:border-y-0 md:border-x border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#0B1F4D] text-sm">Expert Mentorship</h3>
              <p className="text-xs text-slate-600">Guided directly by senior industry leads.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#0B1F4D] text-sm">Certificate of Completion</h3>
              <p className="text-xs text-slate-600">Verifiable digital credentials for your resume.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Who We Serve */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Target Audience & Tailored Pathways
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            Who We Serve
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Empowering learners at every stage of their academic and professional development.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {OFFICIAL_INFO.whoWeServe.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center flex flex-col items-center space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-[#EAF1FF] text-[#3B82F6] flex items-center justify-center">
                {idx === 0 && <GraduationCap className="w-6 h-6" />}
                {idx === 1 && <BookOpen className="w-6 h-6" />}
                {idx === 2 && <Briefcase className="w-6 h-6" />}
                {idx === 3 && <Users className="w-6 h-6" />}
                {idx === 4 && <Building2 className="w-6 h-6" />}
              </div>
              <h3 className="font-serif font-bold text-sm text-[#0B1F4D]">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Our Courses Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50/70 py-12 rounded-3xl border border-slate-200/60">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
              Featured Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D] mt-1">
              Explore Our Practical Courses
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              High-demand tracks in AI, Software QA, Cybersecurity, Data Analytics, and Web Development.
            </p>
          </div>

          <button
            onClick={() => onNavigate('courses')}
            className="px-5 py-2.5 bg-white border border-slate-200 text-[#0B1F4D] hover:text-[#3B82F6] text-xs font-bold rounded-full shadow-sm hover:shadow transition-all inline-flex items-center gap-2 self-start md:self-auto"
          >
            View All 127 Courses
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Featured Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={(id) => onNavigate('course-detail', { courseId: id })}
              onEnquire={onOpenEnquiry}
            />
          ))}
        </div>
      </section>

      {/* Categories Grid Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Complete Taxonomy
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            12 Learning Categories
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Browse our full taxonomy of technology, engineering, management, and growth skills.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onSelectCategory={(slug) => onNavigate('category', { categorySlug: slug })}
            />
          ))}
        </div>
      </section>

      {/* SECTION 7: Simple Enrollment Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-[#0B1F4D] text-white rounded-3xl">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F0A93A]">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            Simple 5-Step Enrollment Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-center">
          {[
            { step: '01', title: 'Explore Courses', desc: 'Browse our 12 categories and choose your desired track.' },
            { step: '02', title: 'Submit Enquiry', desc: 'Fill out the quick batch admission form with your preferences.' },
            { step: '03', title: 'Attend Sessions', desc: 'Join interactive Onsite, Live Online, or Bootcamp classes.' },
            { step: '04', title: 'Practice Projects', desc: 'Build real hands-on projects and case study assignments.' },
            { step: '05', title: 'Get Certified', desc: 'Receive your official Learnieum Certificate of Completion.' },
          ].map((s, idx) => (
            <div key={idx} className="relative p-4 flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-[#F0A93A]/50 text-[#F0A93A] font-bold font-serif text-lg flex items-center justify-center">
                {s.step}
              </div>
              <h3 className="font-serif font-bold text-sm text-white">{s.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
              Verified Value Proposition
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#0B1F4D]">
              Why Learnieum Academy?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We focus strictly on practical knowledge, real project execution, and measurable skill growth. No fluff or outdated theory.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {OFFICIAL_INFO.whyLearnieum.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-2 text-[#0B1F4D] font-serif font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />
                    {item.title}
                  </div>
                  <p className="text-[11px] text-slate-600 pl-6">{item.desc}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => onOpenEnquiry()}
              className="mt-4 px-6 py-3 bg-[#3B82F6] hover:bg-blue-700 text-white font-semibold text-xs rounded-full shadow-md transition-all"
            >
              Start Learning with Learnieum
            </button>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-blue-50 to-slate-100 p-8 rounded-3xl border border-slate-200 space-y-6">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-[#0B1F4D] font-bold text-xl flex items-center justify-center">
                  SK
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#0B1F4D]">
                    {OFFICIAL_INFO.founder}
                  </h3>
                  <p className="text-xs text-[#3B82F6] font-semibold">
                    {OFFICIAL_INFO.founderTitle}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 italic leading-relaxed pt-2 border-t border-slate-100">
                "{OFFICIAL_INFO.introText}"
              </p>
            </div>

            <div className="p-4 bg-[#0B1F4D] text-white rounded-2xl flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-[#F0A93A]">Campus & Training Hub</div>
                <div className="text-slate-300">Dhaka, Bangladesh</div>
              </div>
              <a
                href={`mailto:${OFFICIAL_INFO.email}`}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[11px] transition-colors"
              >
                {OFFICIAL_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Batch Admission / Lead Capture Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0B1F4D] via-[#1E4FBF] to-[#0D255C] text-white p-8 sm:p-12 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="px-3 py-1 bg-[#F0A93A] text-slate-900 font-bold text-xs rounded-full uppercase">
                Admissions Open
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Reserve Your Seat in Upcoming Batches
              </h2>
              <p className="text-slate-200 text-xs sm:text-sm max-w-xl">
                Onsite and Live Online seats are strictly limited per batch to ensure personalized mentorship and hands-on guidance.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOpenEnquiry()}
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#0B1F4D] hover:bg-slate-100 font-bold text-xs rounded-full shadow-lg transition-all text-center"
              >
                Apply for Batch Admission
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left font-serif font-bold text-sm text-[#0B1F4D] flex items-center justify-between gap-4 hover:text-[#3B82F6] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
