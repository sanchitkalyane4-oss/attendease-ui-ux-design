import { access } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { PROFILE } from '@/data/profile';

export async function GET() {
  const resumeFilePath = path.join(
    process.cwd(),
    'public',
    'resume',
    PROFILE.resumeDownloadFilename
  );

  try {
    await access(resumeFilePath);
    return NextResponse.json({
      available: true,
      downloadUrl: PROFILE.resumePublicPath,
      filename: PROFILE.resumeDownloadFilename,
    });
  } catch {
    return NextResponse.json({
      available: false,
      downloadUrl: null,
      filename: PROFILE.resumeDownloadFilename,
    });
  }
}
