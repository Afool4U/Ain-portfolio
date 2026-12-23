import Link from "next/link";
import { copy, projects, projectPath, type Route } from "@/content/portfolio";
import { Icon } from "@/components/Icon";
import Motion from "@/components/Motion";
import Welcome from "@/components/Welcome";
import Tools from "@/components/Tools";
import Flow from "@/components/Flow";

function Liquid({
  label,
  arrow,
}: {
  label: string;
  arrow: "down" | "upRight";
}) {
  const content = (
    <>
      {label}
      <Icon name={arrow} size={22} />
    </>
  );
  return (
    <span className="capsule">
      <span>{content}</span>
      <span aria-hidden="true" className="fill">
        {content}
      </span>
    </span>
  );
}

export default async function Home({ params }: Route) {
  const { locale } = await params;
  const t = copy[locale];

  return (
    <>
      <Welcome locale={locale} />
      <Motion />
      <section className="hero">
        <Flow />
        <div className="hero-copy wrap">
          <h1 tabIndex={-1} lang="en" aria-label="Hi, I’m Ain.">
            <span className="salute">Hi, I’m</span>{" "}
            <span className="signature">
              <span className="pigment">Ain</span>
              <span className="refraction" aria-hidden="true" data-word="Ain" />
            </span>
            .
          </h1>
          <p>{t.intro}</p>
          <div className="actions">
            <a className="liquid" href="#work">
              <Liquid label={t.view} arrow="down" />
            </a>
            <Link className="liquid secondary" href={`/${locale}/about/`}>
              <Liquid label="About me" arrow="upRight" />
            </Link>
          </div>
        </div>
        <a className="descent" href="#screenpaper" aria-label={t.firstProject}>
          <svg aria-hidden="true" viewBox="0 0 44 44">
            {[5, 11, 17, 23, 29, 35, 41].map((y, i) => (
              <g key={y} style={{ animationDelay: i * 0.14 + "s" }}>
                <circle cx="22" cy={y} r="2.05" />
                {i >= 3 && i < 6 && (
                  <>
                    <circle cx={22 - (6 - i) * 6} cy={y} r="2.05" />
                    <circle cx={22 + (6 - i) * 6} cy={y} r="2.05" />
                  </>
                )}
              </g>
            ))}
          </svg>
        </a>
        <Tools locale={locale} />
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
                  data-cursor="VIEW"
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
                <Link
                  href={projectPath(locale, p)}
                  key={p.slug}
                  id={p.slug}
                  data-cursor="OPEN"
                >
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
