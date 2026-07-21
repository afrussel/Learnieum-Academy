import React from 'react';
import { OFFICIAL_INFO } from '../data/coursesData';
import {
  Award,
  CheckCircle2,
  Sparkles,
  Mail,
  MapPin,
  Facebook,
  GraduationCap,
  Users2,
  Globe
} from 'lucide-react';

interface AboutPageProps {
  onOpenEnquiry: (courseTitle?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#0B1F4D] via-[#0D255C] to-[#0A1330] text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#F0A93A] text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-[#F0A93A]" />
            About Learnieum Academy
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white">
            Empowering Future-Ready Talent
          </h1>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {OFFICIAL_INFO.introText}
          </p>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#0B1F4D] to-[#3B82F6] p-2 shadow-xl flex items-center justify-center text-white">
              <div className="w-full h-full rounded-full bg-[#0B1F4D] flex flex-col items-center justify-center text-center p-4">
                <span className="font-serif font-bold text-3xl text-amber-300">SKU</span>
                <span className="font-serif font-bold text-lg text-white mt-1">
                  {OFFICIAL_INFO.founder}
                </span>
                <span className="text-[11px] text-blue-300">
                  {OFFICIAL_INFO.founderTitle}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
              Leadership & Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
              Message from Founder & Lead Trainer
            </h2>
            <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-100 text-xs text-slate-700 italic leading-relaxed">
              "{OFFICIAL_INFO.introText}"
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              At Learnieum Academy, we believe education must directly bridge the gap between academic theory and practical industry requirements. Every course curriculum is designed around real code, real bug testing, and real project deployment.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#3B82F6]" />
                {OFFICIAL_INFO.email}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#3B82F6]" />
                {OFFICIAL_INFO.location}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Brand Promise / Why Learnieum */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Our Core Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            Why Choose Learnieum Academy?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OFFICIAL_INFO.whyLearnieum.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#3B82F6] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-[#0B1F4D]">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Training Modes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
          Flexible Training Delivery Options
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {OFFICIAL_INFO.trainingModes.map((mode, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 text-center font-serif font-bold text-xs text-[#0B1F4D]">
              {mode}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
