import { cookies } from 'next/headers';
import { ExperienceShell } from '@/components/shell/ExperienceShell';
import { resolveExperienceId } from '@/lib/experiences';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ exp?: string | string[]; partial?: string | string[] }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const initialExperience = resolveExperienceId(
    params.exp,
    cookieStore.get('velora_exp')?.value
  );

  return <ExperienceShell initialExperience={initialExperience} />;
}
