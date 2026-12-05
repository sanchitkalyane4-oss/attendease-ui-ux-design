export type ProjectCategory = 'AI & ML' | 'Frontend' | 'Full Stack';

export type ProjectImageKey =
  | 'roadsafe'
  | 'learnsense'
  | 'taskflow'
  | 'hotel'
  | 'attendease';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  isPlaceholderDescription: boolean;
  techStack: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  imageKey: ProjectImageKey;
}

/**
 * Editable portfolio project catalog.
 * Replace placeholder descriptions and set githubUrl / liveDemoUrl once repositories or live deployments are ready.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'roadsafe-ai-dashboard',
    title: 'RoadSafe AI Dashboard',
    category: 'AI & ML',
    shortDescription:
      'Editable placeholder: Analytics dashboard concept focused on visualizing road safety insights, risk indicators, and traffic monitoring workflows.',
    isPlaceholderDescription: true,
    techStack: ['Python', 'React.js', 'TypeScript', 'Tailwind CSS'],
    githubUrl: null,
    liveDemoUrl: null,
    imageKey: 'roadsafe',
  },
  {
    id: 'learnsense-platform',
    title: 'LearnSense – AI-Assisted Learning Platform',
    category: 'AI & ML',
    shortDescription:
      'Editable placeholder: Interactive study workspace designed to organize learning modules and support AI-assisted concept exploration.',
    isPlaceholderDescription: true,
    techStack: ['React.js', 'TypeScript', 'Python', 'Supabase'],
    githubUrl: null,
    liveDemoUrl: null,
    imageKey: 'learnsense',
  },
  {
    id: 'taskflow-pro',
    title: 'TaskFlow Pro – Smart Task Manager',
    category: 'Frontend',
    shortDescription:
      'Editable placeholder: Clean task and workflow management application built for structured planning, status tracking, and daily productivity.',
    isPlaceholderDescription: true,
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
    githubUrl: null,
    liveDemoUrl: null,
    imageKey: 'taskflow',
  },
  {
    id: 'hotel-reservation-system',
    title: 'Hotel Reservation System',
    category: 'Full Stack',
    shortDescription:
      'Editable placeholder: Room availability, guest reservation, and booking management system backed by relational database records.',
    isPlaceholderDescription: true,
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'MySQL'],
    githubUrl: null,
    liveDemoUrl: null,
    imageKey: 'hotel',
  },
  {
    id: 'attendease-system',
    title: 'AttendEase – Smart Student Attendance Management System',
    category: 'Full Stack',
    shortDescription:
      'Editable placeholder: Student attendance tracking application built to streamline classroom roll-call records and summary reporting.',
    isPlaceholderDescription: true,
    techStack: ['React.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    githubUrl: null,
    liveDemoUrl: null,
    imageKey: 'attendease',
  },
];
