import React, { useState } from 'react';
import { OFFICIAL_INFO } from '../data/coursesData';
import {
  Mail,
  MapPin,
  Facebook,
  Send,
  CheckCircle2,
  Phone,
  User,
  MessageSquare,
  Sparkles,
  Building2
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'Batch Admission Enquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0B1F4D] via-[#0D255C] to-[#0A1330] text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-4 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#F0A93A] text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-[#F0A93A]" />
          Admissions & Corporate Helpdesk
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white">
          Contact Learnieum Academy
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
          Have questions about course admissions, batch schedules, or corporate training programs? Reach out to us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column Contact Cards */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#0B1F4D]">Official Contact Details</h3>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50/50">
                <Mail className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">Email Admissions</div>
                  <a href={`mailto:${OFFICIAL_INFO.email}`} className="text-blue-600 hover:underline">
                    {OFFICIAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50/50">
                <MapPin className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">Training Campus & Hub</div>
                  <p>{OFFICIAL_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50/50">
                <Facebook className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">Official Facebook Page</div>
                  <a
                    href={OFFICIAL_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    facebook.com/learnieum
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0B1F4D] text-white p-6 rounded-2xl space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#F0A93A]">
              Founder & Lead Trainer
            </h4>
            <p className="text-xs text-slate-300">
              <strong>{OFFICIAL_INFO.founder}</strong> leads our training initiatives and corporate consulting workshops.
            </p>
          </div>
        </div>

        {/* Right Column Interactive Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#0B1F4D]">Message Received!</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Thank you for contacting <strong>{OFFICIAL_INFO.name}</strong>. Our admissions coordinator will get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-[#3B82F6] text-white text-xs font-semibold rounded-full shadow-sm"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <h3 className="text-xl font-serif font-bold text-[#0B1F4D] mb-4">Send Us a Direct Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Sharmin Akter"
                    className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sharmin@example.com"
                    className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+880 1700 000000"
                    className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subject / Interest Area
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Batch Admission Enquiry">Batch Admission Enquiry</option>
                    <option value="Corporate Training Proposal">Corporate Training Proposal</option>
                    <option value="Workshop & Bootcamp Enquiry">Workshop & Bootcamp Enquiry</option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we assist your learning or training goals?"
                  className="w-full p-3 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#3B82F6] hover:bg-blue-700 text-white font-semibold text-xs rounded-full shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
