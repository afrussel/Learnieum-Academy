import React, { useState, useMemo } from 'react';
import { CourseCard } from '../components/CourseCard';
import { CATEGORIES, COURSES } from '../data/coursesData';
import { CourseLevel, DeliveryMode } from '../types';
import { Search, Filter, BookOpen, Layers, X, Sparkles } from 'lucide-react';

interface CoursesPageProps {
  onNavigate: (page: string, params?: { courseId?: string; categorySlug?: string }) => void;
  onOpenEnquiry: (courseTitle?: string) => void;
  initialCategorySlug?: string;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  onNavigate,
  onOpenEnquiry,
  initialCategorySlug = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategorySlug ? CATEGORIES.find((c) => c.slug === initialCategorySlug)?.id || 'all' : 'all'
  );
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedMode, setSelectedMode] = useState<string>('all');

  // Filter logic
  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      // Category match
      if (selectedCategory !== 'all' && course.categoryId !== selectedCategory) {
        return false;
      }
      // Level match
      if (selectedLevel !== 'all' && course.level !== selectedLevel) {
        return false;
      }
      // Mode match
      if (selectedMode !== 'all' && !course.delivery.includes(selectedMode as DeliveryMode)) {
        return false;
      }
      // Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = course.title.toLowerCase().includes(q);
        const matchesCat = course.categoryName.toLowerCase().includes(q);
        const matchesDesc = course.overview.toLowerCase().includes(q);
        return matchesTitle || matchesCat || matchesDesc;
      }
      return true;
    });
  }, [selectedCategory, selectedLevel, selectedMode, searchQuery]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLevel('all');
    setSelectedMode('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header Header Banner */}
      <div className="bg-[#0B1F4D] text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-4 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F0A93A] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Taxonomy Catalog (12 Categories • 127+ Courses)
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Explore All Learnieum Courses
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mt-2">
            Hands-on practical training in AI, QA Automation, Cybersecurity, Data Analytics, Full-Stack Web Development, and Corporate Leadership.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar Control Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search course title or keyword..."
              className="w-full pl-9 pr-8 py-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
            >
              <option value="all">All 12 Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.totalCourses})
                </option>
              ))}
            </select>
          </div>

          {/* Level Filter */}
          <div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
            >
              <option value="all">All Difficulty Levels</option>
              <option value="Beginner">Beginner Level</option>
              <option value="Intermediate">Intermediate Level</option>
              <option value="Advanced">Advanced Level</option>
              <option value="All Levels">All Levels Welcome</option>
            </select>
          </div>

          {/* Delivery Mode Filter */}
          <div>
            <select
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
              className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
            >
              <option value="all">All Training Modes</option>
              <option value="Onsite">Onsite (Dhaka Campus)</option>
              <option value="Online">Live Online Interactive</option>
              <option value="Hybrid">Hybrid Delivery</option>
              <option value="Bootcamp">Bootcamp Format</option>
            </select>
          </div>
        </div>

        {/* Filter Reset Status Row */}
        {(selectedCategory !== 'all' || selectedLevel !== 'all' || selectedMode !== 'all' || searchQuery) && (
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>
              Showing <strong>{filteredCourses.length}</strong> matching courses
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[#3B82F6] font-semibold hover:underline flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Category Pills Quick Select Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-[#0B1F4D] text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          All Categories
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-2 rounded-full font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
              selectedCategory === cat.id
                ? 'bg-[#3B82F6] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat.name.split('&')[0]}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={(id) => onNavigate('course-detail', { courseId: id })}
              onEnquire={onOpenEnquiry}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0B1F4D]">No exact course match found</h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Try adjusting your search query or filters. You can also submit an enquiry and our team will recommend the right track.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-6 py-2.5 bg-[#3B82F6] text-white font-semibold text-xs rounded-full shadow-sm"
          >
            Reset Search Filters
          </button>
        </div>
      )}
    </div>
  );
};
