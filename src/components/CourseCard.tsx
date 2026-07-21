import React from 'react';
import { Course } from '../types';
import { Clock, BookOpen, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (courseId: string) => void;
  onEnquire: (courseTitle: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse, onEnquire }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_24px_rgba(11,31,77,0.06)] hover:shadow-[0_16px_32px_rgba(11,31,77,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* Thumbnail Banner Header */}
      <div className="relative h-44 bg-gradient-to-br from-[#0B1F4D] via-[#1E4FBF] to-[#3B82F6] p-5 flex flex-col justify-between overflow-hidden">
        {/* Subtle decorative background shapes */}
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500"></div>
        <div className="absolute top-2 right-2 opacity-10 text-white font-serif text-6xl font-bold select-none">
          {course.id.split('-')[0].toUpperCase()}
        </div>

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[#0B1F4D] text-[11px] font-bold rounded-full shadow-sm">
            {course.categoryName.split('&')[0]}
          </span>
          <span className="px-2.5 py-0.5 bg-amber-400/90 text-slate-900 text-[10px] font-bold rounded-full uppercase tracking-wider">
            {course.level}
          </span>
        </div>

        {/* Course Code / Title Preview */}
        <div className="relative z-10 mt-auto">
          <div className="text-white/80 text-[11px] font-mono tracking-wide uppercase">
            {course.id} • {course.totalModules} Modules
          </div>
          <h3 className="text-white font-serif font-bold text-lg leading-snug line-clamp-2 group-hover:text-amber-200 transition-colors">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {course.overview}
        </p>

        {/* Key Highlights list */}
        <div className="space-y-1.5 pt-1 border-t border-slate-100">
          {course.highlights.slice(0, 2).map((highlight, idx) => (
            <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span className="line-clamp-1">{highlight}</span>
            </div>
          ))}
        </div>

        {/* Meta Info Row */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100">
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            {course.duration}
          </span>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {course.delivery.map((mode) => (
              <span
                key={mode}
                className="px-2 py-0.5 bg-blue-50 text-blue-700 font-semibold text-[10px] rounded-md"
              >
                {mode}
              </span>
            ))}
          </div>
        </div>

        {/* Card Actions */}
        <div className="pt-2 grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelectCourse(course.id)}
            className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1 group-hover:bg-blue-50 group-hover:text-blue-700"
          >
            Course Details
            <ArrowRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => onEnquire(course.title)}
            className="w-full py-2 px-3 bg-[#3B82F6] hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
};
