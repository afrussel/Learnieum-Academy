import React, { useState, useEffect } from 'react';
import { LearnieumLogo } from './LearnieumLogo';
import { CATEGORIES, OFFICIAL_INFO } from '../data/coursesData';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Mail,
  Facebook,
  PhoneCall,
  GraduationCap,
  Building2,
  BookOpen,
  Sparkles,
  ArrowRight,
  Cpu,
  CheckSquare,
  ShieldCheck,
  BarChart3,
  Code2,
  Cloud,
  Layout,
  TrendingUp,
  Kanban,
  LineChart,
  Users2,
  Smartphone
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, params?: { courseId?: string; categorySlug?: string }) => void;
  onOpenEnquiry: (courseTitle?: string) => void;
}

const categoryIconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-4 h-4 text-blue-600" />,
  CheckSquare: <CheckSquare className="w-4 h-4 text-emerald-600" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-slate-700" />,
  BarChart3: <BarChart3 className="w-4 h-4 text-amber-600" />,
  Code2: <Code2 className="w-4 h-4 text-cyan-600" />,
  Cloud: <Cloud className="w-4 h-4 text-sky-600" />,
  Layout: <Layout className="w-4 h-4 text-rose-600" />,
  TrendingUp: <TrendingUp className="w-4 h-4 text-purple-600" />,
  Kanban: <Kanban className="w-4 h-4 text-indigo-600" />,
  LineChart: <LineChart className="w-4 h-4 text-teal-600" />,
  Users2: <Users2 className="w-4 h-4 text-yellow-700" />,
  Smartphone: <Smartphone className="w-4 h-4 text-blue-600" />,
};

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenEnquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileCategoryAccordion, setMobileCategoryAccordion] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: string, params?: { courseId?: string; categorySlug?: string }) => {
    onNavigate(page, params);
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Utility Announcement Strip */}
      <div className="bg-[#0B1F4D] text-white py-1.5 px-4 text-xs font-sans border-b border-white/10 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#F0A93A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {OFFICIAL_INFO.tagline}
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">
              Admissions Open for AI, QA & Cybersecurity Bootcamps
            </span>
          </div>

          <div className="flex items-center gap-5 text-slate-300 text-[11px]">
            <a
              href={`mailto:${OFFICIAL_INFO.email}`}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-[#3B82F6]" />
              {OFFICIAL_INFO.email}
            </a>
            <a
              href={OFFICIAL_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#3B82F6] transition-colors"
            >
              <Facebook className="w-3 h-3 text-[#3B82F6]" />
              Facebook Page
            </a>
            <span className="text-slate-400">📍 {OFFICIAL_INFO.location}</span>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 bg-white ${
          scrolled ? 'shadow-md py-2.5 border-b border-slate-100' : 'py-4 border-b border-slate-100/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-lg"
          >
            <LearnieumLogo size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700 hover:text-[#3B82F6]'
              }`}
            >
              Home
            </button>

            {/* Mega Menu Dropdown for Courses */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                onClick={() => handleNavClick('courses')}
                className={`inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors ${
                  currentPage === 'courses' || currentPage === 'category'
                    ? 'text-[#3B82F6] font-semibold'
                    : 'text-slate-700 hover:text-[#3B82F6]'
                }`}
              >
                All Courses & Categories
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Menu Popup Container */}
              {megaMenuOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 grid grid-cols-3 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="col-span-3 pb-3 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F4D]">
                        Explore 12 Learning Categories (127+ Courses)
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Practical hands-on training taught by industry leads
                      </p>
                    </div>
                    <button
                      onClick={() => handleNavClick('courses')}
                      className="text-xs text-[#3B82F6] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      Browse Full Catalog <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleNavClick('category', { categorySlug: cat.slug })}
                      className="text-left p-2.5 rounded-xl hover:bg-slate-50 transition-all flex items-start gap-3 group border border-transparent hover:border-slate-100"
                    >
                      <div className="p-2 rounded-lg bg-blue-50/70 group-hover:bg-blue-100/80 transition-colors flex-shrink-0 mt-0.5">
                        {categoryIconMap[cat.iconName] || <BookOpen className="w-4 h-4 text-blue-600" />}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 group-hover:text-[#3B82F6] transition-colors truncate">
                          {cat.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {cat.totalCourses} Courses
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('corporate-training')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'corporate-training' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700 hover:text-[#3B82F6]'
              }`}
            >
              Corporate Training
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'about' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700 hover:text-[#3B82F6]'
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'contact' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700 hover:text-[#3B82F6]'
              }`}
            >
              Contact
            </button>
          </div>

          {/* Right Action CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('courses')}
              className="p-2 text-slate-600 hover:text-[#3B82F6] hover:bg-slate-100 rounded-full transition-colors"
              title="Search Courses"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenEnquiry()}
              className="px-5 py-2.5 bg-[#3B82F6] hover:bg-blue-700 text-white text-xs font-semibold rounded-full shadow-sm hover:shadow-md transition-all active:scale-95"
            >
              Explore Courses
            </button>
          </div>

          {/* Mobile Menu Toggler Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenEnquiry()}
              className="px-3 py-1.5 bg-[#3B82F6] text-white text-xs font-medium rounded-full"
            >
              Enquire
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-black rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in duration-200">
            <button
              onClick={() => handleNavClick('home')}
              className={`block w-full text-left py-2 text-sm font-medium ${
                currentPage === 'home' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700'
              }`}
            >
              Home
            </button>

            {/* Courses Accordion Mobile */}
            <div>
              <div
                onClick={() => setMobileCategoryAccordion(!mobileCategoryAccordion)}
                className="flex items-center justify-between py-2 text-sm font-medium text-slate-700 cursor-pointer"
              >
                <span>Courses & Categories (12)</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileCategoryAccordion ? 'rotate-180' : ''}`} />
              </div>
              {mobileCategoryAccordion && (
                <div className="pl-3 py-2 space-y-2 border-l-2 border-blue-100 max-h-60 overflow-y-auto">
                  <button
                    onClick={() => handleNavClick('courses')}
                    className="block text-xs font-bold text-[#3B82F6] py-1"
                  >
                    → Browse All 127+ Courses
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleNavClick('category', { categorySlug: cat.slug })}
                      className="block w-full text-left text-xs text-slate-600 py-1 hover:text-blue-600"
                    >
                      {cat.name} ({cat.totalCourses})
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('corporate-training')}
              className={`block w-full text-left py-2 text-sm font-medium ${
                currentPage === 'corporate-training' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700'
              }`}
            >
              Corporate Training
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`block w-full text-left py-2 text-sm font-medium ${
                currentPage === 'about' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700'
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`block w-full text-left py-2 text-sm font-medium ${
                currentPage === 'contact' ? 'text-[#3B82F6] font-semibold' : 'text-slate-700'
              }`}
            >
              Contact
            </button>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('courses')}
                className="w-full py-2.5 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full text-center"
              >
                Search All Courses
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-2.5 bg-[#3B82F6] text-white text-xs font-semibold rounded-full text-center"
              >
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
