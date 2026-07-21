import React from 'react';
import {
  Building2,
  TrendingUp,
  Award,
  Shield,
  Users2,
  CheckCircle2,
  Zap,
  Cpu,
  CheckSquare,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Send
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/coursesData';

interface CorporateTrainingPageProps {
  onOpenEnquiry: (courseTitle?: string) => void;
}

export const CorporateTrainingPage: React.FC<CorporateTrainingPageProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0B1F4D] via-[#0D255C] to-[#0A1330] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#F0A93A] text-xs font-semibold">
            <Building2 className="w-4 h-4 text-[#F0A93A]" />
            Enterprise Talent Enablement & Upskilling
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Empower Teams. Elevate Performance.
          </h1>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Learnieum Academy delivers practical corporate training programs designed to strengthen people, improve workplace performance, and support business growth.
          </p>

          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={() => onOpenEnquiry('Corporate Proposal Request')}
              className="px-7 py-3.5 bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold text-xs rounded-full shadow-lg transition-all flex items-center gap-2"
            >
              Request Corporate Proposal
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5-Icon Strip: Why Invest in Training */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Business Value
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            Why Invest in Corporate Training?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { title: 'Improve Performance', desc: 'Boost operational efficiency and reduce task completion times.', icon: TrendingUp },
            { title: 'Engage Employees', desc: 'Increase talent retention by investing in continuous learning.', icon: Users2 },
            { title: 'Drive Growth', desc: 'Adopt modern AI & automation workflows to scale business output.', icon: Zap },
            { title: 'Enhance Quality', desc: 'Eliminate production bugs with rigorous QA & testing standards.', icon: CheckSquare },
            { title: 'Reduce Risks', desc: 'Protect enterprise infrastructure through security awareness.', icon: ShieldCheck },
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm text-center flex flex-col items-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#EAF1FF] text-[#3B82F6] flex items-center justify-center">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-sm text-[#0B1F4D]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Corporate Training Areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Tailored Domain Modules
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            Our Corporate Training Areas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'AI & Digital Skills',
              desc: 'Generative AI workflows, department prompt engineering, and automated workplace bot integrations.',
              icon: Cpu,
            },
            {
              title: 'Software Testing, QA & Test Automation',
              desc: 'Playwright, Selenium, API automation, CI/CD pipeline integration, and quality governance.',
              icon: CheckSquare,
            },
            {
              title: 'Cybersecurity Awareness & Practices',
              desc: 'Employee phishing defense, secure coding, web application security, and data compliance.',
              icon: ShieldCheck,
            },
            {
              title: 'Leadership & Team Development',
              desc: 'Agile team management, cross-functional engineering leadership, and strategic execution.',
              icon: Users2,
            },
            {
              title: 'Communication & Professional Skills',
              desc: 'Executive technical presentations, client negotiation, and clear documentation practices.',
              icon: MessageSquare,
            },
            {
              title: 'Digital Marketing & Growth Skills',
              desc: 'Performance marketing funnels, data-driven analytics tracking, and social media brand growth.',
              icon: TrendingUp,
            },
          ].map((area, idx) => {
            const IconComp = area.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-3 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#3B82F6] flex items-center justify-center">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1F4D]">{area.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{area.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Approach */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
            Structured Engagement Model
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1F4D]">
            Our 4-Step Training Approach
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { step: '01', name: 'Assess', desc: 'Evaluate team skill baselines and identify specific operational skill gaps.' },
            { step: '02', name: 'Design', desc: 'Craft a custom curriculum using real company case studies and tech tools.' },
            { step: '03', name: 'Deliver', desc: 'Conduct interactive Onsite or Online workshops with hands-on practice.' },
            { step: '04', name: 'Measure', desc: 'Provide post-training evaluation reports and ongoing support.' },
          ].map((s, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#0B1F4D] text-[#F0A93A] font-bold text-sm flex items-center justify-center mx-auto">
                {s.step}
              </div>
              <h3 className="font-serif font-bold text-base text-[#0B1F4D]">{s.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Tagline Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0B1F4D] text-white p-8 sm:p-12 rounded-3xl text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            Practical Learning. Real Skills. Measurable Impact.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Ready to upskill your workforce? Contact Learnieum Academy today to discuss custom corporate programs.
          </p>
          <button
            onClick={() => onOpenEnquiry('Corporate Proposal Request')}
            className="px-8 py-3.5 bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold text-xs rounded-full shadow-lg transition-all"
          >
            Contact Us Today
          </button>
        </div>
      </section>
    </div>
  );
};
