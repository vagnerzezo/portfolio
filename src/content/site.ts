import type { SiteContent } from "@/types/content";

// Textos com [PLACEHOLDER] serão preenchidos pelo dono do projeto.
// width/height das imagens: ajustar às dimensões reais quando os arquivos chegarem em public/images/.
export const site: SiteContent = {
  url: "https://vagnerzezo.vercel.app",
  updatedAt: "2026-11-11",
  gaId: "G-W2VV7N7PR4",
  clarityId: "yu6viyaeek",
  name: { first: "Vagner", last: "Zezo" },
  role: "Desenvolvedor Front-end",
  // 120–160 caracteres: abaixo disso sobra espaço no resultado de busca; acima, o Google corta.
  // Não repete o cargo do <title> ("Desenvolvedor Front-end"), que já aparece na linha de cima.
  description:
    "Front-end engineer e tech lead com mais de 7 anos em e-commerce e aplicações web. Vue, Nuxt, React, Next.js e VTEX, com foco em performance e SEO.",
  intro: "Front-end engineer, Tech Lead.",
  availability: "Disponível para projetos",
  avatar: {
    src: "/images/vz.webp",
    alt: "Retrato de Vagner Zezo",
    // Dimensões reais do arquivo. O hero recorta em círculo (object-cover), então a proporção não distorce.
    width: 273,
    height: 252,
  },
  nav: [
    { label: "Trabalhos", href: "#trabalhos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Contato", href: "#contato" },
  ],
  tech: ["Vue.js", "Nuxt", "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "GSAP"],
  about: {
    image: {
      src: "/images/fullbanners.webp",
      alt: "Vagner Zezo em retrato preto e branco, de óculos, barba e moletom escuro, com a mão apoiada na têmpora diante de uma janela",
      width: 1200,
      height: 2133,
    },
    text: {
      before: "Me chamo Vagner Zezo, sou ",
      highlight: "full Stack com mais de 5 anos de experiência em aplicações web",
      after:
        " ,plataformas internas e ecommerce. Especialista em Vue.js/Nuxt e React/Next.js com TypeScript, com back-end em Node.js e Python (FastAPI), APIs REST, PostgreSQL e Redis. Tech Lead de um time de 3 desenvolvedores, com foco em arquitetura front-end, Design Systems, performance e acessibilidade (ex.: Lighthouse de 66 para 98). Mais de 40 projetos de e-commerce entregues em VTEX, Shopify, Linx Commerce, Nuvemshop e Headless Commerce. Uso agentes de IA e MCP no fluxo de desenvolvimento do time.",
    },
  },
  contact: {
    email: "vagnerzezo@live.com",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/vagner-xavier/" },
      { label: "GitHub", href: "https://github.com/vagnerzezo" },
      { label: "Instagram", href: "https://www.instagram.com/vagnerzezo/" },
    ],
  },
  resumeUrl: "",
};
