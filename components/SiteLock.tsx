"use client";

import { useEffect, useRef, type ReactNode } from "react";

const OPEN_EVENT = "site-locked";

export function LockIcon({ size = 12 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#D1A546" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" ry="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

const BUBBLE_POSITION = {
  below: "top-full mt-3 left-1/2 -translate-x-1/2",
  belowRight: "top-full mt-3 right-0",
  above: "bottom-full mb-3 left-1/2 -translate-x-1/2",
};

/** Looks like the original link, but only announces that the section is closed. */
export function LockedButton({ children, className = "", bubble = "below" }: { children: ReactNode; className?: string; bubble?: keyof typeof BUBBLE_POSITION }) {
  return (
    <span className="group/lock relative inline-flex">
      <button type="button" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={`cursor-pointer ${className}`}>
        {children}
      </button>
      <span aria-hidden="true" className={`pointer-events-none absolute z-50 hidden w-max rounded-lg border border-[#D1A546]/60 bg-[#1A0225] px-4 py-2.5 text-sm font-normal normal-case not-italic tracking-normal text-white opacity-0 shadow-xl transition-opacity group-hover/lock:opacity-100 lg:block ${BUBBLE_POSITION[bubble]}`}>
        In construction until reopening
      </span>
    </span>
  );
}

export function LockedDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      if (!ref.current?.open) ref.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);

    // Visitors redirected from a closed page arrive with ?locked=1.
    const url = new URL(window.location.href);
    if (url.searchParams.has("locked")) {
      open();
      url.searchParams.delete("locked");
      window.history.replaceState(window.history.state, "", url);
    }
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="locked-title"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto w-[min(92vw,26rem)] rounded-3xl border border-[#D1A546]/60 bg-[#1A0225] p-0 text-center text-white backdrop:bg-black/75"
    >
      <div className="p-8">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D1A546]/15">
          <LockIcon size={24} />
        </div>
        <h2 id="locked-title" className="mb-3 text-2xl font-bold">In construction</h2>
        <p className="mb-7 text-base leading-relaxed text-gray-200">
          We are building something new. This section stays closed until reopening.
        </p>
        <button type="button" onClick={() => ref.current?.close()} className="cursor-pointer rounded-full border border-[#D1A546] bg-[#3A0353] px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-[#6107AA]">
          Got it
        </button>
      </div>
    </dialog>
  );
}
