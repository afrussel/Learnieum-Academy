import React from 'react';
import { LearnieumLogo } from './LearnieumLogo';
import { CATEGORIES, OFFICIAL_INFO } from '../data/coursesData';
import { Mail, Facebook, MapPin, ArrowRight, Shield, Award, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string, params?: { courseId?: string; categorySlug?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0A1330] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <LearnieumLogo variant="light" size="lg" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mt-3">
              {OFFICIAL_INFO.introText}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/50 text-[#F0A93A] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Tagline: "{OFFICIAL_INFO.tagline}"
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={OFFICIAL_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#3B82F6] text-white flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${OFFICIAL_INFO.email}`}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#3B82F6] text-white flex items-center justify-center transition-colors"
                aria-label="Email Us"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories Grid (Columns 2 & 3) */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#3B82F6]" />
              Learning Categories (12)
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onNavigate('category', { categorySlug: cat.slug })}
                  className="text-left text-slate-400 hover:text-white transition-colors truncate py-1 flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0"></span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links & Contact */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Home Page
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  All 127+ Courses
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('corporate-training')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Corporate Training
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About Learnieum
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact Admissions
                </button>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <span>{OFFICIAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />
                <a href={`mailto:${OFFICIAL_INFO.email}`} className="hover:text-white transition-colors">
                  {OFFICIAL_INFO.email}
                </a>
              </div>
              <div className="text-[11px] text-slate-500 pt-1">
                Founder & Lead Trainer: <strong className="text-slate-300">{OFFICIAL_INFO.founder}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {OFFICIAL_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400">Verified Training Modes: Onsite · Online · Hybrid · Bootcamps</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
