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
          Artigos e anotações de quem resolve problemas de SQL Server, Azure, Python e IA no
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
          <a
            className="cl-btn cl-btn--link"
            href="https://www.threads.com/@alefcantero"
            target="_blank"
            rel="noreferrer"
          >
            Threads
          </a>{" "}
          {links.linkedin ? (
            <a
              className="cl-btn cl-btn--link"
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          ) : null}{" "}
          {links.instagram ? (
            <a
              className="cl-btn cl-btn--link"
              href={links.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          ) : null}{" "}
          {links.github ? (
            <a
              className="cl-btn cl-btn--link"
              href={links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          ) : null}{" "}
          <a className="cl-btn cl-btn--link" href={links.email}>
            E-mail
          </a>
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
