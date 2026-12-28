import photo from "../assets/bijoy.jpg";
import { timeline } from "../data";
import { Title } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20">
      <div className="wrap">
        <Title a="Leads a team." b="Still writes the code" aside="I head a team of three and stay hands-on. Right now I’m learning Laravel, AI and automation." />
        <div className="mt-12 grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-14">
          <img src={photo} alt="Saif Uddin Bijoy standing with arms crossed, wearing a black shirt" width={900} height={900} loading="lazy" className="aspect-square w-full rounded-2xl object-cover lg:aspect-auto lg:h-full" />
          <ol>
            {timeline.map((t) => (
              <li key={t.title} className="grid gap-x-8 gap-y-1 border-t border-line py-6 last:border-b sm:grid-cols-[130px_1fr]">
                <span className="text-soft">{t.when}</span>
                <div>
                  <h3 className="text-xl tracking-tight">{t.title}</h3>
                  <p className="mt-1">{t.role}</p>
                  {t.text && <p className="mt-2 text-soft">{t.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
