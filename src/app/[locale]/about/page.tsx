import Link from "next/link";
import {
  copy,
  projects,
  projectPath,
  tools,
  type Route,
} from "@/content/portfolio";
import { Icon } from "@/components/Icon";

export async function generateMetadata({ params }: Route) {
  return { title: copy[(await params).locale].about };
}

export default async function About({ params }: Route) {
  const { locale } = await params;
  const t = copy[locale];
  return (
    <article className="detail wrap">
      <Link className="back" href={`/${locale}/#work`}>
        <Icon name="back" />
        {t.back}
      </Link>
      <h1>{locale === "zh" ? "张雪滢 · Camille" : "Camille Zhang"}</h1>
      <p>{t.education}</p>
      <section className="row">
        <h2>{t.topics}</h2>
        <p>{t.focus}</p>
      </section>
      <section className="row">
        <h2>{t.more}</h2>
        <div className="related">
          {projects.slice(0, 4).map((p) => (
            <Link key={p.slug} prefetch={false} href={projectPath(locale, p)}>
              {p[locale].title}
              <Icon name="upRight" size={16} />
            </Link>
          ))}
        </div>
      </section>
      <section className="row">
        <h2>{t.experience}</h2>
        <p>{t.practice}</p>
      </section>
      <section className="row">
        <h2>{locale === "zh" ? "工具" : "Tools"}</h2>
        <p>{tools.join(" · ")}</p>
      </section>
    </article>
  );
}
