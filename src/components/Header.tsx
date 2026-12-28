import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-black">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center gap-9 px-5">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <img src="/favicon.svg" alt="" className="size-8" /> Bijoy
        </a>
        <nav aria-label="Main" className="hidden gap-7 text-[15px] font-medium lg:flex">
          {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-lilac">{n.label}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-5 text-[15px] font-semibold">
          <a href={profile.cv} target="_blank" rel="noreferrer" className="hidden hover:text-lilac sm:block">View CV</a>
          <a href="#contact" className="rounded-full border border-violet px-5 py-2 transition-colors hover:bg-violet">Contact me</a>
          <button className="grid size-10 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-[72px] border-b border-line bg-black px-5 pb-6 lg:hidden">
          {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-t border-line py-4 text-lg">{n.label}</a>)}
          <a href={profile.cv} target="_blank" rel="noreferrer" className="block border-t border-line py-4 text-lg sm:hidden">View CV</a>
        </nav>
      )}
    </header>
  );
}
