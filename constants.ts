
import { Skill, NavItem } from '@/types/types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'ホーム', path: '/' },
  { label: 'ブログ', path: '/blog' },
  { label: '連絡', path: '/contact' },
];

export const SKILLS: Skill[] = [
  { name: 'TypeScript', icon: 'Code2', color: 'bg-blue-100/50' },
  { name: 'React', icon: 'Atom', color: 'bg-cyan-100/50' },
  { name: 'Next.js', icon: 'Zap', color: 'bg-slate-100/50' },
  { name: 'Tailwind CSS', icon: 'Palette', color: 'bg-sky-100/50' },
  { name: 'Supabase', icon: 'Database', color: 'bg-emerald-100/50' },
  { name: 'Motion', icon: 'Sparkles', color: 'bg-purple-100/50' },
];
