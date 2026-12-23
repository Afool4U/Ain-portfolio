import Link from "next/link";
import { copy, projects, projectPath, type Route } from "@/content/portfolio";
import { Icon, Spark } from "@/components/Icon";
import { Welcome, Skills } from "@/components/Motion";
import Flow from "@/components/Flow";

export default async function Home({ params }: Route) {
  const { locale } = await params;
  const t = copy[locale];
  const zh = locale === "zh";
  return (
    <>
      <Welcome locale={locale} />
      <section className="hero">
        <Flow />
        <div className="hero-copy wrap">
          <h1>
            {zh ? (
              <>
                Hi<span className="comma">，</span>我是{" "}
              </>
            ) : (
              <>Hi, I’m </>
            )}
            <span className="ain">
              Ain
              <svg
                viewBox="0 0 205 22"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M3 18 Q80 -6 202 9 Q117 5 7 22Z" fill="currentColor" />
              </svg>
              <Spark />
            </span>
            <span className="period">{zh ? "。" : "."}</span>
          </h1>
          <p>{t.intro}</p>
          <div className="actions">
            <a className="liquid" href="#work">
              <i />
              {t.view}
              <Icon name="down" />
            </a>
            <Link className="liquid secondary" href={`/${locale}/about/`}>
              <i />
              About me
              <Icon name="upRight" size={18} />
            </Link>
          </div>
        </div>
        <a className="scroll" href="#work" aria-label={t.view}>
          SCROLL
          <Icon name="down" size={17} />
        </a>
        <Skills locale={locale} />
      </section>
      <div className="wrap">
        <section className="work" id="work" aria-label={t.work}>
          {projects
            .filter((p) => p.area === "work")
            .map((p, i) => (
              <article className="feature" id={p.slug} key={p.slug}>
                <div>
                  <div className="meta">
                    <span>0{i + 1}</span>
                    {p[locale].category}
                  </div>
                  <h2>{p[locale].title}</h2>
                  <p>{p[locale].summary}</p>
                  <Link
                    className="text-link"
                    prefetch={false}
                    href={projectPath(locale, p)}
                  >
                    {t.read}
                    <Icon name="upRight" />
                  </Link>
                </div>
                <Link
                  href={projectPath(locale, p)}
                  prefetch={false}
                  aria-label={p[locale].title}
                  className="media"
                />
              </article>
            ))}
        </section>
        <section className="lab chapter" id="lab">
          <h2>Lab</h2>
          <div>
            {projects
              .filter((p) => p.area === "lab")
              .map((p) => (
                <Link href={projectPath(locale, p)} key={p.slug} id={p.slug}>
                  <div className="media" />
                  <span>{p[locale].category}</span>
                  <h3>
                    {p[locale].title}
                    <Icon name="upRight" />
                  </h3>
                </Link>
              ))}
          </div>
        </section>
        <section className="chapter bio" id="about">
          <h2>About me</h2>
          <div>
            <p>{t.focus}</p>
            <div className="related">
              {projects.slice(0, 3).map((p) => (
                <Link
                  key={p.slug}
                  href={projectPath(locale, p)}
                  prefetch={false}
                >
                  {p[locale].title}
                  <Icon name="upRight" size={15} />
                </Link>
              ))}
            </div>
            <p>
              {t.education} {t.practice}
            </p>
            <Link className="text-link" href={`/${locale}/about/`}>
              {t.full}
              <Icon name="upRight" />
            </Link>
          </div>
        </section>
        <footer>
          <span>© 张雪滢 · Camille</span>
          <a href="#main">
            {t.home}
            <Icon name="up" size={16} />
          </a>
        </footer>
      </div>
    </>
  );
}
