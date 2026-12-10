export interface CareerStat {
  id: string;
  value: string;
  label: string;
  iconName: 'users' | 'globe' | 'heart' | 'briefcase';
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'award' | 'globe' | 'heart' | 'graduationCap' | 'trendingUp' | 'coffee';
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export interface CultureValue {
  id: string;
  title: string;
  description: string;
  iconName: 'rocket' | 'heart' | 'graduationCap' | 'users';
}

export const HERO_STATS: CareerStat[] = [
  { id: 'team', value: '150+', label: 'Team Members', iconName: 'users' },
  { id: 'countries', value: '12+', label: 'Countries', iconName: 'globe' },
  { id: 'satisfaction', value: '95%', label: 'Employee Satisfaction', iconName: 'heart' },
  { id: 'positions', value: '50+', label: 'Open Positions', iconName: 'briefcase' },
];

export const WHY_JOIN_BENEFITS: BenefitItem[] = [
  {
    id: 'salary',
    title: 'Competitive Salary',
    description: 'Attractive compensation packages and performance bonuses',
    iconName: 'award',
  },
  {
    id: 'remote',
    title: 'Remote Work',
    description: 'Flexible work arrangements and home office stipend',
    iconName: 'globe',
  },
  {
    id: 'health',
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance and wellness programs',
    iconName: 'heart',
  },
  {
    id: 'learning',
    title: 'Learning Budget',
    description: '$2000 annual budget for courses and conferences',
    iconName: 'graduationCap',
  },
  {
    id: 'growth',
    title: 'Growth Opportunities',
    description: 'Clear career paths and promotion opportunities',
    iconName: 'trendingUp',
  },
  {
    id: 'events',
    title: 'Team Events',
    description: 'Regular team building activities and company retreats',
    iconName: 'coffee',
  },
];

export const POSITION_DEPARTMENTS = [
  'All',
  'Engineering',
  'Design',
  'Product',
  'Operations',
] as const;

export const OPEN_POSITIONS: JobPosition[] = [];

export const CULTURE_VALUES: CultureValue[] = [
  {
    id: 'innovation',
    title: 'Innovation First',
    description: 'We encourage creative thinking and embrace new ideas',
    iconName: 'rocket',
  },
  {
    id: 'customer',
    title: 'Customer Centric',
    description: 'We put our customers at the heart of everything we do',
    iconName: 'heart',
  },
  {
    id: 'learning',
    title: 'Continuous Learning',
    description: 'We invest in personal and professional growth',
    iconName: 'graduationCap',
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    description: 'We believe great things happen when we work together',
    iconName: 'users',
  },
];

export const CULTURE_IMAGES = {
  topLeft:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
  bottomLeft:
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  topRight:
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  bottomRight:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
};
export interface ApplicationStep {
  id: string;
  title: string;
  description: string;
  iconName: 'briefcase' | 'users' | 'coffee' | 'award';
}

export const APPLICATION_STEPS: ApplicationStep[] = [
  {
    id: 'apply',
    title: 'Apply',
    description: 'Submit your application online',
    iconName: 'briefcase',
  },
  {
    id: 'review',
    title: 'Review',
    description: 'Our team reviews your profile',
    iconName: 'users',
  },
  {
    id: 'interview',
    title: 'Interview',
    description: 'Meet our team and showcase your skills',
    iconName: 'coffee',
  },
  {
    id: 'offer',
    title: 'Offer',
    description: 'Welcome to the Synthbit family',
    iconName: 'award',
  },
];
export const CAREER_CTA_CONTENT = {
  heading: "Don't See a Perfect Fit?",
  description:
    "Send us your resume anyway! We're always interested in meeting passionate, talented individuals who want to make an impact.",
  primaryCta: {
    label: 'Send General Application',
    href: '/contact?type=general-application',
  },
  secondaryCta: {
    label: 'Contact Recruiting Team',
    href: '/contact?type=recruiting',
  },
};