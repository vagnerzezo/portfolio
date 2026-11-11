import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { Logo } from "@/components/ui/Logo";
import { TagList } from "@/components/ui/Tag";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { projectJsonLd, projectPath } from "@/lib/structured-data";

/*
 * Página própria de cada case. Na home os cases abrem num modal, que não tem URL: o site inteiro
 * concorria por um único endereço nos buscadores. Aqui cada projeto ganha um endereço indexável,
 * com title, description, canonical e dados estruturados próprios.
 *
 * É um Server Component sem nenhuma ilha client: o texto é o mesmo de `src/content/projects.ts`
 * que alimenta o modal, então não existe conteúdo duplicado para manter.
 *
 * generateStaticParams + dynamicParams = false: as 12 páginas são geradas no build (HTML estático)
 * e qualquer slug fora da lista responde 404 de verdade, sem renderizar sob demanda.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const fullName = `${site.name.first} ${site.name.last}`;
const pad = (n: number) => String(n).padStart(2, "0");

/** Corta em limite de palavra para caber na meta description (~155 caracteres). */
function excerpt(text: string, max = 155) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[\s,;:.]+$/, "")}…`;
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const title = `${project.name}: case de front-end`;
  const description = excerpt(project.description);
  const path = projectPath(project);

  return {
    title,
    description,
    // Sem isto a página herdaria o canonical "/" do layout e pediria ao Google para indexar a home.
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: path,
      siteName: fullName,
      title: `${title} — ${fullName}`,
      description,
      // Definir `openGraph` aqui substitui o do layout por inteiro, inclusive a imagem gerada em
      // opengraph-image.tsx. O print do projeto entra no lugar (URL absoluta via metadataBase).
      images: [{ url: project.image.src, alt: project.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${fullName}`,
      description,
      images: [project.image.src],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const details = project.details ?? [{ title: "O projeto", body: project.description }];
  const gallery = project.gallery ?? [];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <header className="border-b border-line">
        <div className="shell flex h-18 items-center justify-between gap-4">
          <Link href="/" className="-m-2 inline-flex min-h-11 items-center p-2 text-bone">
            <Logo className="h-6 w-[54px] md:h-7 md:w-[63px]" />
            <span className="sr-only">{fullName} — início</span>
          </Link>
          <Link
            href="/#trabalhos"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs tracking-[0.08em] text-bone-dim uppercase transition-colors hover:text-bone"
          >
            <span aria-hidden="true">←</span> Todos os projetos
          </Link>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <article className="shell py-16 md:py-24">
          <p className="section-label">
            Projeto <span className="tabular-nums">{pad(index + 1)}</span> / {pad(projects.length)}
            {[project.context, project.year].filter(Boolean).map((item) => ` · ${item}`)}
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.02em]">
            {project.name}
          </h1>
          {project.summary ? (
            <p className="mt-6 max-w-[52ch] text-xl leading-relaxed text-bone-dim">{project.summary}</p>
          ) : null}

          <p className="section-label mt-8">
            Case de front-end por{" "}
            <Link href="/" className="text-bone-dim underline underline-offset-4 hover:text-bone">
              {fullName}
            </Link>
          </p>

          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 1440px) 1344px, 92vw"
            loading="eager"
            className="mt-12 aspect-[16/10] w-full rounded-lg bg-ink-850 object-cover md:mt-16"
          />

          <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-x-10">
            <div className="grid content-start gap-10 lg:col-span-7">
              {details.map((detail) => (
                <section key={detail.title}>
                  <h2 className="section-label">{detail.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-bone-dim">{detail.body}</p>
                </section>
              ))}
            </div>

            <aside className="grid content-start gap-8 lg:col-span-4 lg:col-start-9">
              <section aria-labelledby="case-stack">
                <h2 id="case-stack" className="section-label">
                  Tecnologias
                </h2>
                <TagList tags={project.tags} className="mt-4" />
              </section>
              {project.href || project.repo ? (
                <section aria-labelledby="case-links">
                  <h2 id="case-links" className="section-label">
                    Links
                  </h2>
                  <ul className="mt-2 grid text-bone">
                    {project.href ? (
                      <li>
                        <ArrowLink href={project.href} external>
                          Visitar projeto
                        </ArrowLink>
                      </li>
                    ) : null}
                    {project.repo ? (
                      <li>
                        <ArrowLink href={project.repo} external>
                          Código
                        </ArrowLink>
                      </li>
                    ) : null}
                  </ul>
                </section>
              ) : null}
            </aside>
          </div>

          {gallery.length > 1 ? (
            <section aria-labelledby="case-gallery" className="mt-16 md:mt-24">
              <h2 id="case-gallery" className="section-label">
                Telas
              </h2>
              <ul className="mt-6 grid gap-8 md:grid-cols-2">
                {gallery.map((item) => (
                  <li key={item.image.src}>
                    <figure>
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        sizes="(min-width: 768px) 46vw, 92vw"
                        className="aspect-[16/10] w-full rounded-lg bg-ink-850 object-cover"
                      />
                      {item.label ? (
                        <figcaption className="mt-3 font-mono text-xs text-muted">{item.label}</figcaption>
                      ) : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav aria-label="Outros projetos" className="mt-16 border-t border-line pt-8 md:mt-24">
            <ul className="grid gap-6 sm:grid-cols-2">
              <li>
                <Link href={projectPath(previous)} className="group grid min-h-11 gap-1">
                  <span className="section-label">
                    <span aria-hidden="true">← </span>Projeto anterior
                  </span>
                  <span className="font-display text-3xl underline-offset-4 group-hover:underline md:text-4xl">
                    {previous.name}
                  </span>
                </Link>
              </li>
              <li className="sm:text-right">
                <Link href={projectPath(next)} className="group grid min-h-11 gap-1">
                  <span className="section-label">
                    Próximo projeto<span aria-hidden="true"> →</span>
                  </span>
                  <span className="font-display text-3xl underline-offset-4 group-hover:underline md:text-4xl">
                    {next.name}
                  </span>
                </Link>
              </li>
            </ul>
          </nav>
        </article>
      </main>

      <JsonLd data={projectJsonLd(project)} />
    </>
  );
}
