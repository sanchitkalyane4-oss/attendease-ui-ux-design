import { access } from 'node:fs/promises';
import path from 'node:path';
import PortfolioClient from '@/components/PortfolioClient';
import { PROFILE } from '@/data/profile';

export const dynamic = 'force-dynamic';

async function getResumeStatus(): Promise<{
  available: boolean;
  downloadUrl: string | null;
}> {
  const resumeFilePath = path.join(
    process.cwd(),
    'public',
    'resume',
    PROFILE.resumeDownloadFilename
  );

  try {
    await access(resumeFilePath);
    return {
      available: true,
      downloadUrl: PROFILE.resumePublicPath,
    };
  } catch {
    return {
      available: false,
      downloadUrl: null,
    };
  }
}

export default async function HomePage() {
  const resumeStatus = await getResumeStatus();

  return (
    <PortfolioClient
      resumeAvailable={resumeStatus.available}
      resumeDownloadUrl={resumeStatus.downloadUrl}
    />
  );
}
