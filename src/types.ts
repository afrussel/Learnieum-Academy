export type DeliveryMode = 'Onsite' | 'Online' | 'Hybrid' | 'Bootcamp' | 'Short Course' | 'Custom Corporate Programs';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface Module {
  title: string;
  duration: string;
  topics: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  categoryName: string;
  level: CourseLevel;
  delivery: DeliveryMode[];
  duration: string;
  totalModules: number;
  overview: string;
  valueProposition: string;
  highlights: string[];
  modules: Module[];
  learningOutcomes: string[];
  audience: string[];
  prerequisites?: string[];
  featured?: boolean;
  imageSeed?: string;
  customBannerUrl?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  description: string;
  totalCourses: number;
  highlightColor?: string;
  imageSeed?: string;
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  courseOrCategory: string;
  deliveryPreference: DeliveryMode | 'Corporate';
  organization?: string;
  message?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}
