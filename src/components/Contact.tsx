import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "../data";
import { Title } from "./ui";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "WordPress.org", href: profile.wordpress },
  { label: "Facebook", href: profile.facebook },
];

export default function Contact() {
  const [text, setText] = useState("");
  return (
    <section id="contact" className="relative overflow-hidden pt-24 md:pt-32">
      <div aria-hidden className="hero-glow absolute inset-0" />
      <div className="wrap relative pb-24 text-center md:pb-32">
        <Title center a="Have a project in mind?" b="Tell me what you need" />
        <form className="mx-auto mt-10 flex max-w-[620px] items-center gap-3 rounded-[22px] bg-white p-2.5 pl-6 text-black focus-within:ring-4 focus-within:ring-violet/70"
          onSubmit={(e) => { e.preventDefault(); if (text.trim()) window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text.trim())}`, "_blank", "noopener"); }}>
          <label htmlFor="message" className="sr-only">Your message</label>
          <input id="message" required value={text} onChange={(e) => setText(e.target.value)} placeholder="I need a WordPress plugin that…" className="h-12 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-[#5b5c66]" />
          <button aria-label="Continue in WhatsApp" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-violet text-white transition-colors hover:bg-violet-hover"><ArrowUp /></button>
        </form>
        <p className="mt-4 text-soft">Opens WhatsApp with your message ready to send. Prefer email? <a className="text-ink underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a></p>
      </div>
      <footer className="relative border-t border-line bg-black">
        <div className="wrap flex flex-col gap-5 py-8 text-[15px] text-soft md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((l) => <li key={l.label}><a href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="hover:text-ink">{l.label}</a></li>)}
          </ul>
        </div>
      </footer>
    </section>
  );
}
