'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { EXPERIENCES, type ExperienceId, type ExperienceMeta } from '@/lib/experiences';

interface ExperienceSelectorProps {
  activeExperience: ExperienceId;
  isSwitching: boolean;
  onSelect: (id: ExperienceId) => void;
  onPreload: (id: ExperienceId) => void;
}

export function ExperienceSelector({
  activeExperience,
  isSwitching,
  onSelect,
  onPreload,
}: ExperienceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const popoverId = useId();

  const current: ExperienceMeta =
    EXPERIENCES.find((exp) => exp.id === activeExperience) ?? EXPERIENCES[3];

  useEffect(() => {
    if (!isOpen) return;

    const activeIdx = EXPERIENCES.findIndex((exp) => exp.id === activeExperience);
    const focusTarget = optionRefs.current[activeIdx >= 0 ? activeIdx : 0];
    focusTarget?.focus();

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        !panelRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, activeExperience]);

  const handleListKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (idx + 1) % EXPERIENCES.length;
      optionRefs.current[next]?.focus();
      onPreload(EXPERIENCES[next].id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = (idx - 1 + EXPERIENCES.length) % EXPERIENCES.length;
      optionRefs.current[prev]?.focus();
      onPreload(EXPERIENCES[prev].id);
    } else if (event.key === 'Home') {
      event.preventDefault();
      optionRefs.current[0]?.focus();
      onPreload(EXPERIENCES[0].id);
    } else if (event.key === 'End') {
      event.preventDefault();
      const last = EXPERIENCES.length - 1;
      optionRefs.current[last]?.focus();
      onPreload(EXPERIENCES[last].id);
    }
  };

  return (
    <aside
      aria-label="Design experience switcher"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100] flex flex-col items-end gap-2"
    >
      {isOpen && (
        <div
          ref={panelRef}
          id={popoverId}
          role="listbox"
          aria-label="Choose visual direction"
          className="w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-black/15 bg-white/95 text-[#111111] shadow-2xl backdrop-blur-md p-2"
        >
          <div className="px-3 py-2 flex items-center justify-between border-b border-black/10 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525252]">
              6 Studio Directions
            </span>
            <span className="font-mono text-[11px] text-[#525252] tabular-nums">
              {current.num} / 06
            </span>
          </div>
          <div className="flex flex-col gap-1">
            {EXPERIENCES.map((exp, idx) => {
              const selected = exp.id === activeExperience;
              return (
                <button
                  key={exp.id}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => onPreload(exp.id)}
                  onFocus={() => onPreload(exp.id)}
                  onKeyDown={(e) => handleListKeyDown(e, idx)}
                  onClick={() => {
                    onSelect(exp.id);
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between text-left transition-colors ${
                    selected
                      ? 'bg-[#111111] text-white'
                      : 'hover:bg-black/5 text-[#111111]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/20"
                      style={{ backgroundColor: exp.accentHex }}
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-tight truncate">
                        <span className="font-mono text-xs opacity-75 mr-1.5 tabular-nums">
                          {exp.num}
                        </span>
                        {exp.name}
                      </span>
                      <span
                        className={`block text-xs truncate ${
                          selected ? 'text-white/75' : 'text-[#525252]'
                        }`}
                      >
                        {exp.tagline}
                      </span>
                    </span>
                  </span>
                  {selected && (
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/15 shrink-0 ml-2">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onMouseEnter={() => {
          for (const exp of EXPERIENCES) {
            onPreload(exp.id);
          }
        }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-full border border-black/15 bg-white/95 text-[#111111] shadow-lg backdrop-blur-md flex items-center gap-2.5 hover:bg-white transition-colors"
      >
        <span
          aria-hidden="true"
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: current.accentHex }}
        />
        <span className="font-mono text-xs uppercase tracking-[0.14em] font-semibold tabular-nums">
          {current.num} {current.name}
        </span>
        <span className="text-xs text-[#525252]" aria-hidden="true">
          {isSwitching ? '···' : isOpen ? '▾' : '▴'}
        </span>
      </button>
    </aside>
  );
}
