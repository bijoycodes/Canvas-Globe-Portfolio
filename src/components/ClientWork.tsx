import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { clientWork } from "../data";
import { Button, chip, Title } from "./ui";

export default function ClientWork() {
  const [active, setActive] = useState(0);
  const c = clientWork[active];
  return (
    <section className="py-16 md:py-20">
      <div className="wrap">
        <Title a="Client websites" b="with real systems behind them" aside="Two projects where the website had to work with other software, not only look good." />
        <div className="mt-12 grid gap-8 rounded-2xl bg-panel p-5 md:p-6 lg:grid-cols-[1fr_1.08fr]">
          <div className="flex flex-col p-1 md:p-5">
            <div className="flex flex-wrap gap-2">
              {clientWork.map((w, i) => (
                <button key={w.tab} aria-pressed={i === active} onClick={() => setActive(i)}
                  className={`${chip} border ${i === active ? "border-white/40 bg-black" : "border-transparent bg-raised hover:bg-line"}`}>{w.tab}</button>
              ))}
            </div>
            <div className="my-auto pt-10" aria-live="polite">
              <h3 className="text-[30px] leading-[1.2] tracking-[-0.03em] md:text-4xl">{c.title}</h3>
              <p className="mt-4 text-soft">{c.text}</p>
              <Button href={c.url} className="mt-7">Visit website</Button>
            </div>
          </div>
          <div className="grid min-h-[420px] place-items-center rounded-xl bg-[radial-gradient(80%_80%_at_70%_30%,#4a2fc0,#1f2160_60%,#14152f)] p-6">
            <ol className="w-full max-w-[340px]">
              {c.flow.map((f, i) => (
                <li key={f}>
                  {i > 0 && <ArrowDown aria-hidden className="mx-auto my-3 text-lilac" size={22} />}
                  <div className={`rounded-xl border border-white/12 px-5 py-4 text-center font-semibold ${i === 1 ? "bg-violet" : "bg-[#111116]"}`}>{f}</div>
                </li>
              ))}
              <li className="mt-6 list-none text-center text-sm text-ink/80">{c.note}</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
