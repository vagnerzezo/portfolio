import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { projectPath } from "@/lib/structured-data";

/*
 * /llms.txt: resumo do site em Markdown para assistentes de IA (proposta da comunidade em
 * llmstxt.org; é opcional e o Google não usa). Gerado do mesmo conteúdo de src/content, então
 * não há um segundo texto para manter. `force-static`: vira um arquivo estático no build.
 */
export const dynamic = "force-static";

export function GET() {
  const { before, highlight, after } = site.about.text;
  const fullName = `${site.name.first} ${site.name.last}`;

  const body = [
    `# ${fullName}`,
    `> ${site.description}`,
    `${before}${highlight}${after}`,
    "## Projetos",
    projects
      .map((project) => `- [${project.name}](${site.url}${projectPath(project)}): ${project.summary ?? project.description}`)
      .join("\n"),
    "## Serviços",
    services.map((service) => `- ${service.title}: ${service.tags.join(", ")}`).join("\n"),
    "## Experiência",
    experience
      .map((job) => `- ${job.role}, ${job.company.trim()} (${job.start} — ${job.end ?? "atual"})`)
      .join("\n"),
    "## Contato",
    site.contact.socials.map((social) => `- [${social.label}](${social.href})`).join("\n"),
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
