'use client';

import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
  type ComponentType,
  type ReactNode,
} from 'react';
import { ExperienceSelector } from '@/components/shell/ExperienceSelector';
import { isValidExperience, type ExperienceId } from '@/lib/experiences';

function ExperienceLoadingFallback() {
  return (
    <div
      className="min-h-[82vh] w-full flex items-center justify-center bg-[#FAF9F6] text-[#525252]"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="font-mono text-xs uppercase tracking-[0.2em]">
        Loading Studio Experience…
      </div>
    </div>
  );
}

const ArchitectPlaceholder = dynamic(
  () => import('@/components/experiences/ArchitectPlaceholder'),
  { loading: () => <ExperienceLoadingFallback /> }
);
const ClassicPlaceholder = dynamic(
  () => import('@/components/experiences/ClassicPlaceholder'),
  { loading: () => <ExperienceLoadingFallback /> }
);
const EditorialPlaceholder = dynamic(
  () => import('@/components/experiences/EditorialPlaceholder'),
  { loading: () => <ExperienceLoadingFallback /> }
);
const ModernPlaceholder = dynamic(
  () => import('@/components/experiences/ModernPlaceholder'),
  { loading: () => <ExperienceLoadingFallback /> }
);
const AtelierPlaceholder = dynamic(
  () => import('@/components/experiences/AtelierPlaceholder'),
  { loading: () => <ExperienceLoadingFallback /> }
);
const NoirPlaceholder = dynamic(
  () => import('@/components/experiences/NoirPlaceholder'),
  { loading: () => <ExperienceLoadingFallback /> }
);

const EXPERIENCE_COMPONENTS: Record<ExperienceId, ComponentType> = {
  architect: ArchitectPlaceholder,
  classic: ClassicPlaceholder,
  editorial: EditorialPlaceholder,
  modern: ModernPlaceholder,
  atelier: AtelierPlaceholder,
  noir: NoirPlaceholder,
};

const EXPERIENCE_PRELOADERS: Record<ExperienceId, () => Promise<unknown>> = {
  architect: () => import('@/components/experiences/ArchitectPlaceholder'),
  classic: () => import('@/components/experiences/ClassicPlaceholder'),
  editorial: () => import('@/components/experiences/EditorialPlaceholder'),
  modern: () => import('@/components/experiences/ModernPlaceholder'),
  atelier: () => import('@/components/experiences/AtelierPlaceholder'),
  noir: () => import('@/components/experiences/NoirPlaceholder'),
};

interface ErrorBoundaryProps {
  experienceId: ExperienceId;
  onReset: () => void;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ExperienceErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.experienceId !== this.props.experienceId && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-[82vh] flex items-center justify-center px-6 py-24 bg-[#FAF9F6] text-[#111111]">
          <div className="max-w-md w-full border border-black/15 bg-white p-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B91C1C] mb-3">
              Experience Render Error
            </p>
            <h1 className="font-display text-2xl font-bold mb-3">
              Unable to render this direction.
            </h1>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onReset();
              }}
              className="min-h-[44px] px-5 py-2.5 bg-[#111111] text-white text-sm font-medium"
            >
              Reset to Modern
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

function readCookieExperience(): ExperienceId | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith('velora_exp='));
  const val = match ? decodeURIComponent(match.split('=')[1] ?? '') : '';
  return isValidExperience(val) ? val : null;
}

function writeCookieExperience(id: ExperienceId) {
  if (typeof document === 'undefined') return;
  document.cookie = `velora_exp=${encodeURIComponent(id)}; path=/; max-age=31536000; samesite=lax`;
}

function SearchParamsSync({
  onSync,
}: {
  onSync: (resolved: ExperienceId) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const queryExp = searchParams.get('exp');
    if (isValidExperience(queryExp)) {
      writeCookieExperience(queryExp);
      onSync(queryExp);
      return;
    }
    const cookieExp = readCookieExperience();
    if (cookieExp) {
      onSync(cookieExp);
    }
  }, [searchParams, onSync]);

  return null;
}

export function ExperienceShell({
  initialExperience,
}: {
  initialExperience: ExperienceId;
}) {
  const router = useRouter();
  const [activeExperience, setActiveExperience] =
    useState<ExperienceId>(initialExperience);
  const [isPending, startTransition] = useTransition();
  const switchSeqRef = useRef(0);
  const preloadedRef = useRef<Set<ExperienceId>>(new Set([initialExperience]));

  const handlePreload = useCallback((id: ExperienceId) => {
    if (preloadedRef.current.has(id)) return;
    preloadedRef.current.add(id);
    void EXPERIENCE_PRELOADERS[id]().catch(() => {
      preloadedRef.current.delete(id);
    });
  }, []);

  const handleSync = useCallback((resolved: ExperienceId) => {
    setActiveExperience((prev) => (prev === resolved ? prev : resolved));
  }, []);

  const handleSelect = useCallback(
    (nextId: ExperienceId) => {
      const seq = ++switchSeqRef.current;
      writeCookieExperience(nextId);

      void EXPERIENCE_PRELOADERS[nextId]()
        .catch(() => undefined)
        .finally(() => {
          if (switchSeqRef.current !== seq) return;
          startTransition(() => {
            setActiveExperience(nextId);
            router.push(`/?exp=${nextId}`, { scroll: false });
          });
        });
    },
    [router]
  );

  const ActiveComponent = EXPERIENCE_COMPONENTS[activeExperience];

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsSync onSync={handleSync} />
      </Suspense>

      <ExperienceErrorBoundary
        experienceId={activeExperience}
        onReset={() => handleSelect('modern')}
      >
        <div
          data-experience={activeExperience}
          className="min-h-[82vh] w-full relative"
        >
          <ActiveComponent />
        </div>
      </ExperienceErrorBoundary>

      <ExperienceSelector
        activeExperience={activeExperience}
        isSwitching={isPending}
        onSelect={handleSelect}
        onPreload={handlePreload}
      />
    </>
  );
}
