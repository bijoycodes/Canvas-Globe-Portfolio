import { useState } from "react";
import { Check } from "lucide-react";
import { services } from "../data";
import { Button, Title } from "./ui";

export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="py-16 md:py-20">
      <div className="wrap">
        <Title a="One developer." b="The whole build" aside="WordPress, front end, integrations and automation, handled together so nothing falls between two people." />
        <div className="mt-12 flex flex-col gap-2 lg:h-[420px] lg:flex-row lg:items-end">
          {services.map((s, i) => {
            const on = i === active;
            return (
              <div key={s.title} style={{ "--h": `${on ? 420 : s.height}px` } as React.CSSProperties}
                className={`service relative overflow-hidden rounded-2xl lg:h-(--h) lg:min-w-0 lg:basis-0 ${on ? "corner-glow lg:grow-[2.6]" : "bg-panel hover:bg-raised lg:grow"}`}>
                <h3 className={on ? "" : "h-full"}>
                  <button aria-expanded={on} onClick={() => setActive(i)} className={`flex w-full items-start p-6 text-left text-xl leading-7 tracking-tight ${on ? "pb-3" : "h-full lg:px-4 lg:text-[17px] xl:px-5 xl:text-lg"}`}>{s.title}</button>
                </h3>
                {on && (
                  <div className="px-6 pb-6 lg:w-[400px]">
                    <p className="text-soft">{s.text}</p>
                    <ul className="mt-6 space-y-3">
                      {s.points.map((p) => <li key={p} className="flex items-center gap-3"><Check size={17} className="text-mint" />{p}</li>)}
                    </ul>
                    <Button href="#contact" kind="outline" className="mt-8 lg:absolute lg:bottom-6">Start a project</Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
