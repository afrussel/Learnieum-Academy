import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CategoryPage } from './pages/CategoryPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CorporateTrainingPage } from './pages/CorporateTrainingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeCourseId, setActiveCourseId] = useState<string>('ai-101');
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>('artificial-intelligence');
  
  const [enquiryModalOpen, setEnquiryModalOpen] = useState<boolean>(false);
  const [enquiryCourseTitle, setEnquiryCourseTitle] = useState<string>('');
  const [isCorporateEnquiry, setIsCorporateEnquiry] = useState<boolean>(false);

  // Sync window location hash for browser history navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (hash.startsWith('course/')) {
        const id = hash.replace('course/', '');
        setActiveCourseId(id);
        setCurrentPage('course-detail');
      } else if (hash.startsWith('category/')) {
        const slug = hash.replace('category/', '');
        setActiveCategorySlug(slug);
        setCurrentPage('category');
      } else if (hash === 'courses') {
        setCurrentPage('courses');
      } else if (hash === 'corporate-training') {
        setCurrentPage('corporate-training');
      } else if (hash === 'about') {
        setCurrentPage('about');
      } else if (hash === 'contact') {
        setCurrentPage('contact');
      } else {
        setCurrentPage('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string, params?: { courseId?: string; categorySlug?: string }) => {
    if (page === 'course-detail' && params?.courseId) {
      setActiveCourseId(params.courseId);
      window.location.hash = `#/course/${params.courseId}`;
    } else if (page === 'category' && params?.categorySlug) {
      setActiveCategorySlug(params.categorySlug);
      window.location.hash = `#/category/${params.categorySlug}`;
    } else if (page === 'home') {
      window.location.hash = '#/';
    } else {
      window.location.hash = `#/${page}`;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiry = (courseTitle?: string) => {
    if (courseTitle && courseTitle.toLowerCase().includes('corporate')) {
      setIsCorporateEnquiry(true);
    } else {
      setIsCorporateEnquiry(false);
    }
    setEnquiryCourseTitle(courseTitle || '');
    setEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-800 flex flex-col font-sans selection:bg-[#3B82F6] selection:text-white">
      {/* Sticky Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Main View Page Render */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onOpenEnquiry={handleOpenEnquiry} />
        )}

        {currentPage === 'courses' && (
          <CoursesPage
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
            initialCategorySlug={activeCategorySlug}
          />
        )}

        {currentPage === 'category' && (
          <CategoryPage
            categorySlug={activeCategorySlug}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentPage === 'course-detail' && (
          <CourseDetailPage
            courseId={activeCourseId}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentPage === 'corporate-training' && (
          <CorporateTrainingPage onOpenEnquiry={handleOpenEnquiry} />
        )}

        {currentPage === 'about' && (
          <AboutPage onOpenEnquiry={handleOpenEnquiry} />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Course Admission & Corporate Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        defaultCourseTitle={enquiryCourseTitle}
        isCorporate={isCorporateEnquiry}
      />
    </div>
  );
}
