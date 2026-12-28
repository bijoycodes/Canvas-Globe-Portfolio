import { Check, CircleCheck } from "lucide-react";
import { process, projects } from "../data";
import { Button, Title } from "./ui";

export default function Work() {
  return (
    <section id="work" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1360px] px-5">
        <Title center a="Pick a project." b="See how it was built" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((p) => (
            <article key={p.name} className={`flex flex-col rounded-2xl p-6 ${p.featured ? "bg-[linear-gradient(160deg,#35363e,#1b1b20_65%)]" : "bg-panel"}`}>
              <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 min-h-[72px] text-soft">{p.pitch}</p>
              <p className="mt-4 text-[32px] font-semibold tracking-[-0.04em]">{p.tech}</p>
              {p.url
                ? <Button href={p.url} kind="outline" className="mt-5 !px-4">View on GitHub</Button>
                : <Button href="#contact" className="mt-5 !px-4">Ask about it</Button>}
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[15px]">
                {p.points.map((t) => <li key={t} className="flex items-center gap-2.5"><CircleCheck size={18} className="shrink-0 text-dim" />{t}</li>)}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium">
                {p.tags.map((t) => <li key={t} className="rounded-full bg-white/8 px-3 py-1">{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-[880px]">
          <h3 className="flex items-center gap-4 text-center text-[15px] font-medium before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">What I handle on a project</h3>
          <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-3">
            {process.map((t) => <li key={t} className="flex items-center gap-2.5 text-[15px]"><Check size={17} className="shrink-0 text-mint" />{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
