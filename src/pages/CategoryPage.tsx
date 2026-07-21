import React from 'react';
import { CourseCard } from '../components/CourseCard';
import { CATEGORIES, COURSES, OFFICIAL_INFO } from '../data/coursesData';
import { ArrowLeft, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

interface CategoryPageProps {
  categorySlug: string;
  onNavigate: (page: string, params?: { courseId?: string; categorySlug?: string }) => void;
  onOpenEnquiry: (courseTitle?: string) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categorySlug,
  onNavigate,
  onOpenEnquiry,
}) => {
  const category = CATEGORIES.find((c) => c.slug === categorySlug) || CATEGORIES[0];
  const categoryCourses = COURSES.filter((c) => c.categoryId === category.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back Button */}
      <div>
        <button
          onClick={() => onNavigate('courses')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#3B82F6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Categories & Courses
        </button>
      </div>

      {/* Category Hero Banner */}
      <div className="bg-gradient-to-br from-[#0B1F4D] via-[#1E4FBF] to-[#0A1330] text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-6 relative overflow-hidden text-left">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F0A93A] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Category Spotlight • {category.totalCourses} Verified Courses
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            {category.name}
          </h1>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            {category.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Industry-Led Trainers
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Hands-On Projects
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Certificate of Completion
            </span>
          </div>
        </div>
      </div>

      {/* Category Course List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-[#0B1F4D]">
            Available Courses in {category.name}
          </h2>
          <span className="text-xs text-slate-500">
            Showing {categoryCourses.length} sample tracks (Total taxonomy: {category.totalCourses})
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={(id) => onNavigate('course-detail', { courseId: id })}
              onEnquire={onOpenEnquiry}
            />
          ))}
        </div>
      </div>

      {/* Category Enquiry Banner */}
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 text-center space-y-4">
        <h3 className="text-xl font-serif font-bold text-[#0B1F4D]">
          Looking for a custom course or specialized training in {category.name}?
        </h3>
        <p className="text-xs text-slate-600 max-w-xl mx-auto">
          We offer customized Bootcamps, Short Courses, and Corporate Training modules tailored to specific tech stacks and team goals.
        </p>
        <button
          onClick={() => onOpenEnquiry(`Category Request: ${category.name}`)}
          className="px-6 py-3 bg-[#3B82F6] hover:bg-blue-700 text-white font-semibold text-xs rounded-full shadow-md transition-all"
        >
          Enquire About {category.name}
        </button>
      </div>
    </div>
  );
};
