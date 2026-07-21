import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building, User, Mail, Phone, BookOpen } from 'lucide-react';
import { CATEGORIES, COURSES, OFFICIAL_INFO } from '../data/coursesData';
import { DeliveryMode } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourseTitle?: string;
  isCorporate?: boolean;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultCourseTitle = '',
  isCorporate = false,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    courseOrCategory: defaultCourseTitle || COURSES[0].title,
    deliveryPreference: (isCorporate ? 'Custom Corporate Programs' : 'Onsite') as DeliveryMode | string,
    organization: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Submit logging or API simulation
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0B1F4D] text-white p-6 flex items-center justify-between relative">
          <div>
            <div className="inline-flex items-center gap-2 text-[#F0A93A] text-xs font-semibold tracking-wider uppercase mb-1">
              <BookOpen className="w-4 h-4" />
              {isCorporate ? 'Enterprise Training Enquiry' : 'Course Admission Enquiry'}
            </div>
            <h3 className="text-xl font-bold font-serif text-white">
              {isCorporate ? 'Request Corporate Training Program' : 'Enroll in Learnieum Academy'}
            </h3>
            <p className="text-slate-300 text-xs mt-1">
              {isCorporate
                ? 'Get a tailored training plan and proposal for your organization.'
                : 'Take the first step towards acquiring future-ready practical skills.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-[#0B1F4D]">Enquiry Submitted Successfully!</h4>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you for reaching out to <strong>{OFFICIAL_INFO.name}</strong>. Our admissions team will review your details and contact you via email or phone shortly.
              </p>
              <div className="p-4 bg-blue-50/60 rounded-xl text-left text-xs text-slate-700 max-w-md mx-auto space-y-1">
                <p className="font-semibold text-[#0B1F4D]">Direct Admissions Contact:</p>
                <p>Email: <a href={`mailto:${OFFICIAL_INFO.email}`} className="text-blue-600 font-medium">{OFFICIAL_INFO.email}</a></p>
                <p>Location: {OFFICIAL_INFO.location}</p>
              </div>
              <button
                onClick={handleReset}
                className="mt-4 px-6 py-2.5 bg-[#3B82F6] hover:bg-blue-700 text-white font-medium rounded-full transition-colors shadow-md text-sm"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Tanvir Hossain"
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. tanvir@example.com"
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+880 1700 000000"
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Training Mode */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Training Format
                  </label>
                  <select
                    value={formData.deliveryPreference}
                    onChange={(e) => setFormData({ ...formData, deliveryPreference: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {OFFICIAL_INFO.trainingModes.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Course or Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Selected Course or Interest Area
                </label>
                <select
                  value={formData.courseOrCategory}
                  onChange={(e) => setFormData({ ...formData, courseOrCategory: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <optgroup label="Featured Courses">
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="All 12 Learning Categories">
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={`Category: ${cat.name}`}>
                        Category: {cat.name} ({cat.totalCourses} Courses)
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Organization (if corporate) */}
              {isCorporate && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company / Organization Name
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Grameenphone / BRAC / Tech Ltd."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Additional Notes or Questions
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Mention target batch start, group size, or specific topics required..."
                  className="w-full p-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              {/* Footer CTA */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#3B82F6] hover:bg-blue-700 text-white text-xs font-semibold rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
