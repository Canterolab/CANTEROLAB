import Image from "next/image";
import Link from "next/link";

import { ArticleCard } from "@/components/lab/article-card";
import { EditorialTag } from "@/components/lab/editorial-tag";
import { SectionHead } from "@/components/lab/section-head";
import { maisLidos } from "@/config/home";
import { siteConfig } from "@/config/site";
import { ARTICLE_CATEGORIES } from "@/lib/article-schema";
import { type Article, getAllArticles } from "@/lib/articles";

function pickPopular(articles: Article[], exclude: Set<string>, limit: number) {
  const curated = maisLidos
    .map((href) => articles.find((article) => article.href === href))
    .filter((article): article is Article => Boolean(article))
    .filter((article) => !exclude.has(article.href));
  const pool = curated.length
    ? curated
    : articles.filter((a) => !exclude.has(a.href));
  return pool.slice(0, limit);
}

function topTopics(articles: Article[], limit = 12) {
  const counts = new Map<string, { label: string; categorySlug: string; count: number }>();
  for (const article of articles) {
    for (const tag of article.tags) {
      const key = tag.toLocaleLowerCase("pt-BR");
      const current = counts.get(key);
      if (current) current.count += 1;
      else counts.set(key, { label: tag, categorySlug: article.categorySlug, count: 1 });
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, limit);
}


const socialIcons: Record<string, string> = {
  threads: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  email: "M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2.3.3L12 11l7.7-5.7H4.3zM20 7.6l-8 5.9-8-5.9V19h16V7.6z",
};

function SocialIcon({ name }: { name: keyof typeof socialIcons }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={socialIcons[name]} />
    </svg>
  );
}

export default function Home() {
  const articles = getAllArticles();
  // O destaque é sempre o artigo mais recente: um artigo fixado por
  // `featured` ficava no topo para sempre, mesmo meses depois de publicado.
  const featured = articles[0];
  const latest = articles.filter((article) => article !== featured).slice(0, 6);
  // Um artigo aparece uma única vez na home: destaque, últimas e "mais lidos"
  // nunca repetem o mesmo card. Com poucos artigos, as seções sem novidade
  // somem ou viram resumo da editoria em vez de duplicar o card.
  const shown = new Set(
    [featured?.href, ...latest.map((article) => article.href)].filter(
      (href): href is string => Boolean(href),
    ),
  );
  const popular = pickPopular(articles, shown, 5);
  const shownWithPopular = new Set([
    ...shown,
    ...popular.map((article) => article.href),
  ]);
  const topics = topTopics(articles);
  const editorias = ARTICLE_CATEGORIES.map((category) => {
    const categoryArticles = articles.filter(
      (article) => article.categorySlug === category.slug,
    );
    return {
      ...category,
      articles: categoryArticles,
      unseen: categoryArticles.filter((article) => !shownWithPopular.has(article.href)),
    };
  })
    .filter((category) => category.articles.length > 0)
    .slice(0, 3);

  // A editoria de IA ainda não tem artigos publicados: ela aparece como
  // "em breve" em vez de sumir ou exibir um artigo falso.
  const iaCategory = ARTICLE_CATEGORIES.find((category) => category.slug === "ia");
  const iaEmpty =
    iaCategory && !articles.some((article) => article.categorySlug === "ia");

  const { links } = siteConfig;

  return (
    <>
      <section className="wrap hero-intro" aria-labelledby="home-title">
        <span className="cl-label cl-label--accent cl-rise">{"// CanteroLab · blog de estudos"}</span>
        <h1 id="home-title" className="cl-rise d1">
          Banco de dados, cloud e código,{" "}
          <span className="grad-text">investigados a fundo.</span>
        </h1>
        <p className="cl-rise d2">
          Artigos e anotações de quem resolve problemas de SQL, Azure, Python e IA no
          dia a dia, e os estudos de AWS e MySQL que estão começando.
        </p>
      </section>

      {featured ? (
        <section className="hero wrap cl-rise d3" aria-label="Artigo em destaque">
          <ArticleCard article={featured} variant="featured" headingLevel={2} priority />
        </section>
      ) : (
        <section className="wrap">
          <p className="cl-empty">Os primeiros artigos estão a caminho.</p>
        </section>
      )}

      {latest.length || popular.length ? (
        <section className="sec wrap">
          <div className="g-home">
            <div className="g-latest">
              <SectionHead id="ultimas" title="Últimas publicações" href="/artigos" />
              {latest.length ? (
                <div className="grid-2">
                  {latest.map((article) => (
                    <ArticleCard key={article.href} article={article} />
                  ))}
                </div>
              ) : (
                <p className="cl-empty">Novos artigos aparecem aqui.</p>
              )}
            </div>
            <aside className="g-side" aria-label="Mais lidos e tópicos">
              {popular.length ? (
                <div>
                  <SectionHead title="Mais lidos" />
                  {popular.map((article, index) => (
                    <ArticleCard
                      key={article.href}
                      article={article}
                      variant="compact"
                      rank={index + 1}
                    />
                  ))}
                </div>
              ) : null}
              {topics.length ? (
                <div>
                  <SectionHead title="Tópicos" />
                  <div className="chips">
                    {topics.map((topic) => (
                      <EditorialTag
                        key={topic.label}
                        label={topic.label}
                        categorySlug={topic.categorySlug}
                        href={`/artigos/${topic.categorySlug}`}
                        variant="chip"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </aside>
          </div>
        </section>
      ) : null}

      {editorias.length || iaEmpty ? (
        <section className="sec wrap" aria-label="Por editoria">
          <div className="grid-3">
            {editorias.map((editoria) => {
              const [main, ...rest] = editoria.unseen;
              return (
                <div className="edblock" key={editoria.slug}>
                  <SectionHead title={editoria.label} href={`/artigos/${editoria.slug}`} />
                  {main ? (
                    <>
                      <ArticleCard article={main} showDescription={false} />
                      {rest.slice(0, 2).map((article) => (
                        <ArticleCard
                          key={article.href}
                          article={article}
                          variant="compact"
                          showTag={false}
                        />
                      ))}
                    </>
                  ) : (
                    <p className="cl-empty">
                      {editoria.articles.length === 1
                        ? "1 artigo nesta editoria — já exibido acima."
                        : `${editoria.articles.length} artigos nesta editoria — já exibidos acima.`}
                    </p>
                  )}
                </div>
              );
            })}
            {iaEmpty ? (
              <div className="edblock" key="ia">
                <SectionHead title="IA" />
                <p className="cl-empty">
                  Em breve — os primeiros artigos sobre LLMs, agentes, RAG e Text-to-SQL estão
                  a caminho.
                </p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="sec wrap" aria-label="Acompanhe o Lab">
        <SectionHead title="Acompanhe o Lab" />
        <p>
          O Lab é um blog de estudos: artigos, anotações e experimentos sobre dados, cloud e
          IA, para ler e consultar quando precisar. Comece por uma editoria acima ou explore
          todos os artigos.
        </p>
        <p>
          <Link className="cl-btn cl-btn--primary" href="/artigos">
            Ver todos os artigos
          </Link>{" "}
          <a className="cl-iconbtn" href="https://www.threads.com/@alefcantero" target="_blank" rel="noreferrer" aria-label="Threads" title="Threads"><SocialIcon name="threads" /></a>{" "}
          {links.linkedin ? (<a className="cl-iconbtn" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><SocialIcon name="linkedin" /></a>) : null}{" "}
          {links.instagram ? (<a className="cl-iconbtn" href={links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><SocialIcon name="instagram" /></a>) : null}{" "}
          {links.github ? (<a className="cl-iconbtn" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><SocialIcon name="github" /></a>) : null}{" "}
          <a className="cl-iconbtn" href={links.email} aria-label="E-mail" title="E-mail"><SocialIcon name="email" /></a>
        </p>
      </section>

      <section className="sec wrap" aria-label="Quem escreve">
        <div className="strip">
          <Image
            src={siteConfig.authorPhoto}
            alt={`Foto de ${siteConfig.author}`}
            width={72}
            height={72}
            sizes="72px"
          />
          <p>
            <b>Quem escreve:</b> {siteConfig.author}, Tech Lead em ERP/PDV para varejo e 8+ anos
            de SQL Server. O Lab reúne o que estudo, testo e aplico no dia a dia.
          </p>
          <Link className="cl-btn cl-btn--link" href="/sobre">
            Sobre o autor
          </Link>
        </div>
      </section>
      <div className="foot-gap" />
    </>
  );
}
