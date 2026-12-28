import type { ReactNode } from "react";

/** Two-line section title: white statement, grey follow-up. */
export function Title({ a, b, aside, center }: { a: string; b: string; aside?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "text-center" : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"}>
      <h2 className="text-[34px] leading-[1.15] tracking-[-0.035em] md:text-5xl md:leading-[56px]">
        {a}
        <span className="block text-dim">{b}</span>
      </h2>
      {aside && <div className="max-w-[376px] text-soft md:w-[376px]">{aside}</div>}
    </div>
  );
}

const styles = {
  solid: "bg-violet hover:bg-violet-hover",
  outline: "border border-ink/80 hover:bg-white/10",
};
export function Button({ href, children, kind = "solid", className = "" }: { href: string; children: ReactNode; kind?: keyof typeof styles; className?: string }) {
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external && { target: "_blank", rel: "noreferrer" })}
      className={`inline-flex h-12 items-center justify-center rounded-2xl px-8 font-bold transition-colors ${styles[kind]} ${className}`}>
      {children}
    </a>
  );
}

export const chip = "rounded-full px-4 py-2.5 text-sm font-semibold transition-colors";
