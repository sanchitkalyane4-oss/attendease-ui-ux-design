export interface EducationInfo {
  degree: string;
  institution: string;
  location: string;
  status: string;
  expectedGraduation: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  heroIntro: string;
  aboutParagraphs: string[];
  education: EducationInfo;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePublicPath: string;
  resumeDownloadFilename: string;
}

export const PROFILE: ProfileData = {
  name: 'Sanchit Kalyane',
  shortName: 'Sanchit Kalyane',
  role: 'AI & ML Student | Frontend Developer | Aspiring Software Engineer',
  heroIntro:
    'I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building modern web applications, solving problems and exploring emerging technologies.',
  aboutParagraphs: [
    'I am a motivated Computer Science Engineering student at REVA University, Bengaluru, focusing on Artificial Intelligence and Machine Learning alongside practical frontend and software development.',
    'I enjoy turning ideas into structured, responsive web applications using React, TypeScript, and Tailwind CSS, while strengthening my foundation in Python, databases, and machine learning concepts.',
  ],
  education: {
    degree: 'B.Tech – Computer Science Engineering (AI & ML)',
    institution: 'REVA University',
    location: 'Bengaluru',
    status: 'Currently pursuing second year.',
    expectedGraduation: '2029',
  },
  email: 'sanchitkalyane4@gmail.com',
  githubUrl: 'https://github.com/sanchitkalyane4-oss',
  linkedinUrl: 'https://www.linkedin.com/in/sanchit-kalyane-53885831b',
  resumePublicPath: '/resume/Sanchit-Kalyane-Resume.pdf',
  resumeDownloadFilename: 'Sanchit-Kalyane-Resume.pdf',
};
