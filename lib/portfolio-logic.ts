import type { ProjectCategory, ProjectItem } from '../data/projects';

export type ProjectFilter = 'All' | ProjectCategory;

export const PROJECT_FILTERS: ProjectFilter[] = ['All', 'AI & ML', 'Frontend', 'Full Stack'];

export function filterProjects(projects: ProjectItem[], filter: ProjectFilter): ProjectItem[] {
  if (filter === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === filter);
}

export function getProjectFilterCounts(
  projects: ProjectItem[]
): Record<ProjectFilter, number> {
  return {
    All: projects.length,
    'AI & ML': projects.filter((p) => p.category === 'AI & ML').length,
    Frontend: projects.filter((p) => p.category === 'Frontend').length,
    'Full Stack': projects.filter((p) => p.category === 'Full Stack').length,
  };
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  sanitized: ContactFormValues;
  errors: ContactValidationErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactInput(input: Partial<ContactFormValues>): ContactValidationResult {
  const sanitized: ContactFormValues = {
    name: typeof input.name === 'string' ? input.name.trim() : '',
    email: typeof input.email === 'string' ? input.email.trim() : '',
    subject: typeof input.subject === 'string' ? input.subject.trim() : '',
    message: typeof input.message === 'string' ? input.message.trim() : '',
  };

  const errors: ContactValidationErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (sanitized.name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (sanitized.subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (sanitized.subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (sanitized.message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (sanitized.message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    sanitized,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = encodeURIComponent(values.subject);
  const body = encodeURIComponent(
    `${values.message}\n\n---\nFrom: ${values.name} (${values.email})`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
