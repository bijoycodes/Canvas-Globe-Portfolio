import { useState } from "react";
import { Search } from "lucide-react";
import { stack, techGroups } from "../data";
import { chip, Title } from "./ui";

export default function Stack() {
  const [group, setGroup] = useState(techGroups[0]);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  // A search looks through every group, not just the selected one.
  const shown = stack.filter((t) => (q ? t.name.toLowerCase().includes(q) : t.group === group));
  return (
    <section id="stack" className="py-16 md:py-20">
      <div className="wrap">
        <Title a="Choose your stack." b="I’ll work with it" aside="The project decides the technology. These are the tools I use, and you can search for yours." />
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {techGroups.map((g) => (
              <button key={g} aria-pressed={!q && g === group} onClick={() => { setGroup(g); setQuery(""); }}
                className={`${chip} ${!q && g === group ? "bg-white text-black" : "bg-raised hover:bg-line"}`}>{g}</button>
            ))}
          </div>
          <label className="flex h-11 items-center gap-3 rounded-full border border-line px-4 focus-within:border-lilac md:w-[256px]">
            <Search size={18} /><span className="sr-only">Search the stack</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a technology" className="w-full bg-transparent outline-none placeholder:text-soft" />
          </label>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4" aria-live="polite">
          {shown.map((t) => (
            <li key={t.name} className="tile-glow flex min-h-[84px] items-center gap-3 rounded-2xl p-4 md:p-5">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white">
                {t.icon
                  ? <svg viewBox="0 0 24 24" className="size-6" fill={`#${t.icon.hex}`} aria-hidden><path d={t.icon.path} /></svg>
                  : <span aria-hidden className="font-bold text-black">{t.name[0]}</span>}
              </span>
              <span className="min-w-0 font-semibold">{t.name}</span>
            </li>
          ))}
        </ul>
        {!shown.length && <p className="text-soft">“{query}” isn’t on my list yet. <a href="#contact" className="text-ink underline underline-offset-4">Ask me about it</a>.</p>}
      </div>
    </section>
  );
}
