import React, { useState } from 'react';
import { CourseCard } from '../components/CourseCard';
import { COURSES, OFFICIAL_INFO } from '../data/coursesData';
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronDown,
  Users,
  Send,
  Zap,
  Sparkles,
  MapPin,
  Laptop,
  GraduationCap
} from 'lucide-react';

interface CourseDetailPageProps {
  courseId: string;
  onNavigate: (page: string, params?: { courseId?: string; categorySlug?: string }) => void;
  onOpenEnquiry: (courseTitle?: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  courseId,
  onNavigate,
  onOpenEnquiry,
}) => {
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  const [openModuleIndex, setOpenModuleIndex] = useState<number | null>(0);

  const relatedCourses = COURSES.filter((c) => c.id !== course.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back Navigation Button */}
      <div>
        <button
          onClick={() => onNavigate('courses')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#3B82F6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Course Catalog
        </button>
      </div>

      {/* Hero Header Section */}
      <div className="bg-gradient-to-br from-[#0B1F4D] via-[#1E4FBF] to-[#0A1330] text-white p-8 sm:p-12 rounded-3xl shadow-xl relative overflow-hidden text-left space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="px-3 py-1 bg-white/10 text-[#F0A93A] rounded-full border border-white/10">
              {course.categoryName}
            </span>
            <span className="px-3 py-1 bg-amber-400 text-slate-900 font-bold rounded-full">
              {course.level}
            </span>
            <span className="text-slate-300 font-mono">Course Code: {course.id}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
            {course.title}
          </h1>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            {course.valueProposition}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-300 border-t border-white/10 pt-4">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-4 h-4 text-[#F0A93A]" />
              Duration: {course.duration}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <BookOpen className="w-4 h-4 text-[#F0A93A]" />
              {course.totalModules} Detailed Curriculum Modules
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Award className="w-4 h-4 text-[#F0A93A]" />
              Certificate of Completion
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Layout with Sticky Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column - Detailed Syllabus & Overview */}
        <div className="lg:col-span-8 space-y-10 text-left">
          {/* Overview */}
          <section className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0B1F4D]">Course Overview</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {course.overview}
            </p>
          </section>

          {/* 4 Highlights Grid */}
          <section className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0B1F4D]">Key Course Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {course.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#3B82F6] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-800 leading-snug">{highlight}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Modules Syllabus Accordion */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-serif font-bold text-[#0B1F4D]">Curriculum Modules</h2>
              <span className="text-xs text-slate-500 font-medium">{course.totalModules} Modules</span>
            </div>

            <div className="space-y-3">
              {course.modules.map((mod, idx) => {
                const isOpen = openModuleIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => setOpenModuleIndex(isOpen ? null : idx)}
                      className="w-full p-5 text-left font-serif font-bold text-sm text-[#0B1F4D] flex items-center justify-between gap-4 hover:text-[#3B82F6] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span>{mod.title}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-400 font-sans font-normal hidden sm:inline">
                          {mod.duration}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-0 border-t border-slate-100 pt-3">
                        <p className="text-xs font-semibold text-slate-700 mb-2">Key Topics Covered:</p>
                        <ul className="space-y-1.5 text-xs text-slate-600 pl-2">
                          {mod.topics.map((topic, tIdx) => (
                            <li key={tIdx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] flex-shrink-0"></span>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Learning Outcomes Checklist */}
          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80 space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0B1F4D]">What You Will Learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {course.learningOutcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Target Audience & Prerequisites */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
              <h3 className="font-serif font-bold text-sm text-[#0B1F4D] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#3B82F6]" />
                Who Should Attend
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {course.audience.map((aud, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {aud}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
              <h3 className="font-serif font-bold text-sm text-[#0B1F4D] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#3B82F6]" />
                Prerequisites
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {course.prerequisites?.map((pre, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    {pre}
                  </li>
                )) || <li className="text-xs text-slate-500">No strict prerequisites required.</li>}
              </ul>
            </div>
          </section>
        </div>

        {/* Right Sticky Sidebar - Course Facts & Action Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="pb-4 border-b border-slate-100 space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-blue-600">
                Batch Admission Status
              </span>
              <h3 className="text-lg font-serif font-bold text-[#0B1F4D]">
                Enrolment Open
              </h3>
              <p className="text-xs text-slate-500">
                Onsite & Live Online Seats Available
              </p>
            </div>

            {/* Course Facts Checklist */}
            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Difficulty Level:</span>
                <span className="font-bold text-[#0B1F4D]">{course.level}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Duration:</span>
                <span className="font-bold text-[#0B1F4D]">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Curriculum:</span>
                <span className="font-bold text-[#0B1F4D]">{course.totalModules} Modules</span>
              </div>
              <div className="flex items-start justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Training Mode:</span>
                <div className="text-right font-bold text-[#0B1F4D]">
                  {course.delivery.join(', ')}
                </div>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">Certificate:</span>
                <span className="font-bold text-emerald-600">Official Included</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => onOpenEnquiry(course.title)}
                className="w-full py-3 bg-[#3B82F6] hover:bg-blue-700 text-white text-xs font-semibold rounded-full shadow-md transition-all text-center flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                Apply / Enquire for Course
              </button>
            </div>

            {/* Contact Support Note */}
            <div className="pt-4 border-t border-slate-100 text-center space-y-1 text-[11px] text-slate-500">
              <p>Need help choosing a batch?</p>
              <a href={`mailto:${OFFICIAL_INFO.email}`} className="text-blue-600 font-semibold hover:underline">
                {OFFICIAL_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Related Courses Section */}
      <section className="pt-10 border-t border-slate-200 space-y-6">
        <h2 className="text-xl font-serif font-bold text-[#0B1F4D]">Related Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedCourses.map((rc) => (
            <CourseCard
              key={rc.id}
              course={rc}
              onSelectCourse={(id) => onNavigate('course-detail', { courseId: id })}
              onEnquire={onOpenEnquiry}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
