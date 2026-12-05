export type SkillIconKey = 'code' | 'layout' | 'database' | 'wrench' | 'cpu';

export interface SkillGroup {
  id: string;
  category: string;
  iconKey: SkillIconKey;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    iconKey: 'code',
    items: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    iconKey: 'layout',
    items: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'database',
    category: 'Database',
    iconKey: 'database',
    items: ['MySQL', 'Supabase', 'Firebase'],
  },
  {
    id: 'tools',
    category: 'Tools',
    iconKey: 'wrench',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'interest',
    category: 'Area of Interest',
    iconKey: 'cpu',
    items: ['Artificial Intelligence and Machine Learning'],
  },
];
