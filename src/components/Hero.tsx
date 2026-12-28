import type { ReactNode } from "react";
import { Check, Code2, MapPin, PackageCheck, RefreshCw, Users } from "lucide-react";
import { Button } from "./ui";

function Card({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-2xl bg-[linear-gradient(160deg,rgb(38_38_44/.82),rgb(16_16_17/.9)_60%)] p-6 text-left">
      <div aria-hidden className="relative mb-6 h-[190px] select-none">{children}</div>
      <h2 className="mb-2 text-xl tracking-tight">{title}</h2>
      <p className="text-soft">{text}</p>
    </div>
  );
}
const mock = "absolute rounded-xl border border-white/10 bg-raised";
const badge = "absolute grid place-items-center rounded-xl bg-violet shadow-[0_8px_30px_rgb(103_61_230/.5)]";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-16 md:pt-[88px]">
      <div aria-hidden className="hero-glow absolute inset-0" />
      <div className="wrap relative text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#1d1640] px-4 py-1.5 text-[13px] font-semibold text-lilac sm:text-sm">
          <Code2 size={17} /> 4+ years with international clients
        </p>
        <h1 className="mx-auto mt-5 max-w-[760px] text-[42px] leading-[1.1] tracking-[-0.045em] md:text-[60px] md:leading-[66px]">
          Websites and plugins built around your business
        </h1>
        <p className="mx-auto mt-5 max-w-[620px] text-lg text-soft">
          I’m Saif Uddin Bijoy, a full stack developer. I build custom WordPress, WooCommerce and React projects, from first requirements to launch.
        </p>
        <Button href="#work" className="mt-8 min-w-[200px]">See my work</Button>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] text-soft">
          <li className="flex items-center gap-2"><MapPin size={17} /> Dhaka, Bangladesh</li>
          <li className="flex items-center gap-2"><Users size={17} /> Head of custom development at Forazitech</li>
        </ul>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Card title="Custom plugins" text="WordPress plugins made for one job, with clean admin screens your team can use.">
            <div className={`${mock} inset-x-2 top-6 p-4 text-sm`}>
              <p className="mb-3 font-semibold">Backups</p>
              {["my-website.suitcase", "my-shop.suitcase"].map((f) => (
                <p key={f} className="flex items-center justify-between border-t border-white/5 py-2.5 text-soft">
                  {f}<span className="rounded-md border border-white/15 px-2.5 py-1 text-xs">Restore</span>
                </p>
              ))}
            </div>
            <span className={`${badge} right-0 top-0 size-14`}><PackageCheck /></span>
          </Card>
          <Card title="Connected stores" text="WooCommerce linked to supplier APIs, so stock and prices update on their own.">
            <div className={`${mock} left-2 right-10 top-3 p-4 text-sm`}>
              <p className="mb-3 font-semibold">Product import</p>
              {["Products", "Stock", "Prices"].map((f) => (
                <p key={f} className="flex items-center justify-between border-t border-white/5 py-2 text-soft">
                  {f}<Check size={16} className="text-mint" />
                </p>
              ))}
            </div>
            <span className={`${badge} bottom-1 right-1 size-14`}><RefreshCw /></span>
          </Card>
          <Card title="AI-ready WordPress" text="An MCP server inside WooCommerce, so AI assistants can read products and orders.">
            <div className={`${mock} inset-x-2 top-3 overflow-hidden`}>
              <p className="flex gap-1.5 bg-white/5 px-3 py-2">{[0, 1, 2].map((i) => <i key={i} className="size-2 rounded-full bg-white/20" />)}</p>
              <pre className="px-4 py-3 font-mono text-[12px] leading-6 text-soft"><span className="text-lilac">POST</span> /wp-json/mcp/v1/server{"\n"}"method": "tools/call"{"\n"}"name": "get_products"</pre>
            </div>
            <p className="absolute bottom-0 right-0 rounded-xl border border-violet bg-black px-4 py-3 text-sm">Which products are in stock?</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
