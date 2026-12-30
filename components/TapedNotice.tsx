import type { ReactNode } from "react";

const TAPE = "absolute shadow-[0_1px_4px_rgb(0_0_0/0.45)]";
const stripes = (angle: number) => ({
  backgroundImage: `repeating-linear-gradient(${angle}deg, #F8BC1C 0 7px, #17120A 7px 14px)`,
});

/** Frosted glass panel fenced off with construction tape. Snow settles on the top strip. */
export default function TapedNotice({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto mb-[min(2.25rem,3vh)] mt-1 w-full max-w-3xl">
      <div className="border border-white/20 bg-linear-to-br from-white/20 via-[#3A0353]/35 to-[#1A0225]/50 px-5 py-[clamp(0.95rem,2.6vh,1.9rem)] shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] backdrop-blur-lg backdrop-brightness-75 md:px-6">
        {children}
      </div>
      <span aria-hidden="true" className={`${TAPE} -left-[3px] -top-2 -bottom-2.5 w-[5px] rotate-[0.3deg] md:w-1.5`} style={stripes(45)} />
      <span aria-hidden="true" className={`${TAPE} -right-[3px] -top-2.5 -bottom-2 w-[5px] -rotate-[0.3deg] md:w-1.5`} style={stripes(45)} />
      <span aria-hidden="true" className={`${TAPE} -bottom-[3px] -left-2.5 -right-2 h-[5px] rotate-[0.15deg] md:-left-3.5 md:-right-3 md:h-1.5`} style={stripes(-45)} />
      <span aria-hidden="true" data-snow="box" className={`${TAPE} -top-[3px] -left-2 -right-2.5 h-[5px] md:-left-3 md:-right-3.5 md:h-1.5`} style={stripes(-45)} />
    </div>
  );
}
