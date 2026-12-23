import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { copy, projects, projectPath, type Locale } from "@/content/portfolio";
import { Icon } from "@/components/Icon";

type Params = { locale: Locale; area: string; slug: string };
type Props = { params: Promise<Params> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ area, slug }) => ({ area, slug }));

function find({ area, slug }: Params) {
  const p = projects.find((p) => p.area === area && p.slug === slug);
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: Props) {
  const route = await params;
  const entry = find(route)[route.locale];
  return { title: entry.title, description: entry.summary };
}

export default async function Detail({ params }: Props) {
  const route = await params;
  const { locale } = route;
  const p = find(route);
  const entry = p[locale];
  const t = copy[locale];
  const back = (
    <Link className="back" href={`/${locale}/#${p.slug}`}>
      <Icon name="back" size={18} />
      {t.back}
    </Link>
  );
  if (p.slug === "screenpaper") {
    const imported =
      process.env.NODE_ENV === "development" &&
      existsSync(join(process.cwd(), "private", "screenpaper.html"));
    return (
      <article className="document">
        <div className="wrap">
          {back}
          <h1>{t.original}</h1>
        </div>
        {imported ? (
          <iframe
            title={t.original}
            src="/screenpaper-source/"
            sandbox="allow-scripts allow-downloads allow-same-origin"
          />
        ) : (
          <div className="blank" />
        )}
      </article>
    );
  }
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="detail wrap">
      {back}
      <div className="meta">{entry.category}</div>
      <h1>{entry.title}</h1>
      <p>{entry.summary}</p>
      <div className="media" />
      {entry.sections.map(([title, body]) => (
        <section className="row" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      {p.url && (
        <a className="text-link" href={p.url} rel="noreferrer">
          {t.code}
          <Icon name="upRight" />
        </a>
      )}
      <footer>
        {back}
        <Link href={projectPath(locale, next)} prefetch={false}>
          {t.next} · {next[locale].title}
          <Icon name="arrow" size={17} />
        </Link>
      </footer>
    </article>
  );
}
