import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { Project } from "@/types/content";

/*
 * Dados estruturados (JSON-LD) derivados do conteúdo em src/content: nada é digitado aqui, então
 * o schema nunca diverge do que a página mostra.
 *
 * Por que três entidades ligadas por @id em vez de um `Person` solto:
 * - WebSite dá ao Google o nome do site para exibir no resultado de busca;
 * - ProfilePage é o tipo que o Google documenta para páginas sobre uma pessoa;
 * - Person é a entidade em si, e as páginas de case apontam para ela como autora.
 */

const fullName = `${site.name.first} ${site.name.last}`;
const unique = <T,>(items: T[]) => [...new Set(items)];

export const PERSON_ID = `${site.url}/#person`;
const WEBSITE_ID = `${site.url}/#website`;

export const projectPath = (project: Project) => `/projetos/${project.slug}`;

export function homeJsonLd() {
  const { before, highlight, after } = site.about.text;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: fullName,
        inLanguage: "pt-BR",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profilepage`,
        url: site.url,
        name: `${fullName} — ${site.role}`,
        inLanguage: "pt-BR",
        dateModified: site.updatedAt,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: fullName,
        jobTitle: site.role,
        description: `${before}${highlight}${after}`,
        url: site.url,
        image: `${site.url}${site.avatar.src}`,
        // Tecnologias do marquee + as dos serviços (é de onde vêm VTEX, Linx Commerce, WCAG...).
        knowsAbout: unique([...site.tech, ...services.flatMap((service) => service.tags)]),
        // Só os cargos atuais (`end: null`).
        worksFor: experience
          .filter((job) => job.end === null)
          .map((job) => ({ "@type": "Organization", name: job.company.trim() })),
        alumniOf: unique(education.academic.map((item) => item.institution)).map((name) => ({
          "@type": "CollegeOrUniversity",
          name,
        })),
        sameAs: site.contact.socials
          .map((social) => social.href)
          .filter((href) => href.startsWith("http") && !href.includes("[PLACEHOLDER]")),
      },
    ],
  };
}

/** Página de case: trilha de navegação + o trabalho em si, com a pessoa do site como autora. */
export function projectJsonLd(project: Project) {
  const url = `${site.url}${projectPath(project)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: site.url },
          { "@type": "ListItem", position: 2, name: project.name, item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#case`,
        url,
        name: project.name,
        description: project.summary ?? project.description,
        image: `${site.url}${project.image.src}`,
        inLanguage: "pt-BR",
        keywords: project.tags.join(", "),
        author: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        ...(project.href ? { sameAs: project.href } : {}),
      },
    ],
  };
}
