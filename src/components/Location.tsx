import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Clock, Globe2, MessagesSquare } from "lucide-react";
import { Globe } from "canvas-globe/react";
import type { GeoGlobe, GeoGlobeOptions } from "canvas-globe";
import { cities, home } from "../data";
import { Title } from "./ui";

const theme: GeoGlobeOptions["theme"] = {
  ocean: ["#0d0d10", "#08080a"], land: "#0d0d10", dot: "#ffffff", border: "transparent", graticule: "transparent",
  atmosphere: "rgba(170,160,255,.22)", rim: "rgba(210,205,255,.5)", marker: "#673de6", markerGlow: "rgba(103,61,230,.6)",
  arc: "#7b5cf5", arcHead: "#ffffff", label: "#ffffff", focus: "#a99bff", shade: false,
};

/** Violet name tag with a dot under it. */
const renderMarker: GeoGlobeOptions["renderMarker"] = (ctx, m, { x, y }) => {
  const text = String((m as { city?: string }).city ?? "");
  ctx.save();
  ctx.fillStyle = "#7b5cf5";
  ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.font = '700 13px "DM Sans Variable", sans-serif';
  const w = ctx.measureText(text).width + 20;
  ctx.fillStyle = "#673de6";
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 40, w, 28, 5); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, x, y - 25.5);
  ctx.restore();
  return 16;
};

const timeIn = (zone: string, d: Date) => new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(d);

/** Minutes a zone is ahead of UTC at a given moment. */
function offset(zone: string, d: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(d).map((x) => [x.type, Number(x.value)]));
  return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - d.getTime()) / 60000);
}
function difference(zone: string, d: Date) {
  const min = offset(home.zone, d) - offset(zone, d);
  if (!min) return "Same time as Dhaka";
  const h = Math.floor(Math.abs(min) / 60), m = Math.abs(min) % 60;
  return `Dhaka is ${h ? `${h} ${h === 1 ? "hour" : "hours"}` : ""}${h && m ? " " : ""}${m ? `${m} min` : ""} ${min > 0 ? "ahead" : "behind"}`;
}

const viewerZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const facts = [
  { icon: Globe2, title: "Based in Dhaka", text: "I work remotely with clients in other countries." },
  { icon: Clock, title: "Clear about time", text: "Pick your city to see the difference before you plan a call." },
  { icon: MessagesSquare, title: "Easy to reach", text: "Message me on WhatsApp or by email, whichever suits you." },
];

export default function Location() {
  const [city, setCity] = useState(() => cities.find((c) => c.zone === viewerZone) ?? cities[0]);
  const [now, setNow] = useState(() => new Date());
  const globe = useRef<GeoGlobe>(null);
  const first = useRef(true);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const middle = useMemo(() => {
    // Centre between the two cities along the great circle, so both stay in view.
    const v = [home, city].map(({ lat, lon }) => { const a = lat * Math.PI / 180, o = lon * Math.PI / 180; return [Math.cos(a) * Math.cos(o), Math.cos(a) * Math.sin(o), Math.sin(a)]; });
    const [x, y, z] = [0, 1, 2].map((i) => v[0][i] + v[1][i]);
    return { lon: Math.atan2(y, x) * 180 / Math.PI, lat: Math.max(-35, Math.min(45, Math.atan2(z, Math.hypot(x, y)) * 180 / Math.PI)) };
  }, [city]);
  const start = useRef(middle);
  const markers = useMemo(() => [{ ...home, city: home.name }, { ...city, city: city.name }], [city]);
  const arcs = useMemo(() => [{ from: home, to: city, width: 2 }], [city]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    globe.current?.flyTo(middle.lon, middle.lat);
  }, [middle]);

  return (
    <section id="location" className="relative overflow-hidden py-16 md:py-20">
      <div aria-hidden className="globe-glow absolute inset-0" />
      <div className="wrap relative">
        <Title a="Working from Dhaka," b="whatever your time zone" aside={
          <div className="md:ml-auto md:w-[292px]">
            <label htmlFor="city" className="text-[15px] font-semibold text-ink">Your city</label>
            <div className="relative mt-2">
              <select id="city" value={city.name} onChange={(e) => setCity(cities.find((c) => c.name === e.target.value)!)}
                className="h-11 w-full appearance-none rounded-full border border-line bg-black px-4 text-ink">
                {cities.map((c) => <option key={c.name}>{c.name}</option>)}
              </select>
              <ChevronDown size={18} className="pointer-events-none absolute right-4 top-3" />
            </div>
            <p className="mt-2 text-sm text-mint" aria-live="polite">{difference(city.zone, now)}</p>
          </div>
        } />
        <div className="mx-auto mt-8 max-w-[640px]">
          <Globe ref={globe} licenseKey={import.meta.env.VITE_CANVAS_GLOBE_LICENSE || null}
            theme={theme} landStyle="dots" dotSpacing={2} dotSize={1.1} stars={false} graticule={false} shade={false}
            radiusRatio={0.43} center={start.current} autoRotate={false} zoomable={false} markers={markers} arcs={arcs} renderMarker={renderMarker}
            style={{ touchAction: "pan-y", cursor: "grab" }}
            ariaLabel={`Globe with a route from Dhaka to ${city.name}. Drag or use the arrow keys to turn it.`} />
        </div>
        <p className="-mt-1 text-center text-lg">
          {timeIn(city.zone, now)} in {city.name}<span className="text-soft">, {timeIn(home.zone, now)} in Dhaka</span>
        </p>
        <ul className="mt-14 grid gap-10 text-center md:grid-cols-3">
          {facts.map((f) => (
            <li key={f.title}>
              <f.icon className="mx-auto" size={22} />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mx-auto mt-1 max-w-[290px] text-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
