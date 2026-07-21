import React from 'react';
import { Category } from '../types';
import {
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
  Smartphone,
  ArrowRight
} from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  onSelectCategory: (slug: string) => void;
}

const categoryIconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-6 h-6 text-[#3B82F6]" />,
  CheckSquare: <CheckSquare className="w-6 h-6 text-emerald-600" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-slate-800" />,
  BarChart3: <BarChart3 className="w-6 h-6 text-amber-600" />,
  Code2: <Code2 className="w-6 h-6 text-cyan-600" />,
  Cloud: <Cloud className="w-6 h-6 text-sky-600" />,
  Layout: <Layout className="w-6 h-6 text-rose-600" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-purple-600" />,
  Kanban: <Kanban className="w-6 h-6 text-indigo-600" />,
  LineChart: <LineChart className="w-6 h-6 text-teal-600" />,
  Users2: <Users2 className="w-6 h-6 text-yellow-700" />,
  Smartphone: <Smartphone className="w-6 h-6 text-blue-600" />,
};

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onSelectCategory }) => {
  return (
    <button
      onClick={() => onSelectCategory(category.slug)}
      className="bg-white text-left p-6 rounded-2xl border border-slate-200/80 shadow-[0_8px_24px_rgba(11,31,77,0.05)] hover:shadow-[0_16px_32px_rgba(11,31,77,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group h-full"
    >
      <div>
        {/* Header Icon + Course Badge */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-full bg-[#EAF1FF] flex items-center justify-center group-hover:bg-[#3B82F6] group-hover:text-white transition-colors duration-300">
            {categoryIconMap[category.iconName]}
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 font-bold text-[11px] rounded-full group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
            {category.totalCourses} Courses
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-serif font-bold text-[#0B1F4D] group-hover:text-[#3B82F6] transition-colors mb-2">
          {category.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
          {category.description}
        </p>
      </div>

      {/* Footer Link CTA */}
      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#3B82F6]">
        <span>Explore Category</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
      </div>
    </button>
  );
};
