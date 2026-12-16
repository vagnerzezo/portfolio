import type { Experience } from "@/types/content";

// Ordem: mais recente primeiro. `end: null` marca o emprego atual.
// Tags extraídas das tecnologias citadas em cada descrição.
export const experience: Experience[] = [
  {
    start: "2025",
    end: null,
    role: "Full-Stack",
    company: "Milhas Plus",
    description:
      "Desenvolvimento de ponta a ponta de plataformas internas de operação e gestão, abrangendo modelagem de dados, interfaces, APIs e integrações. Modelei e automatizei fluxos operacionais com etapas, status e regras de transição, além de desenvolver dashboards, filtros avançados e formulários dinâmicos configuráveis por templates, reduzindo em aproximadamente 30% o tempo dedicado a tarefas manuais. Construí aplicações responsivas utilizando Nuxt 3, Vue 3, React, TypeScript, Tailwind CSS e HeroUI, atendendo mais de 60 usuários internos. Desenvolvi e mantive APIs REST com FastAPI e Node.js, implementando regras de negócio, validação de payloads com Pydantic, autenticação JWT, controle de acesso por perfil e integrações externas. Também otimizei consultas no PostgreSQL, implementei cache com Redis para dados de leitura frequente, refatorei código legado e ampliei a cobertura de testes com Vitest. Estruturei logs das APIs e monitorei métricas e erros em produção por meio de dashboards no Grafana, agilizando o diagnóstico e a resolução de incidentes. Atuei ainda na evolução dos módulos Hub do Emissor, Quadro Operacional, Financeiro, Eventos, Templates de Formulário, Dashboard e Gestão de Contas, padronizando as interfaces com o Design System interno.",
    tags: ["Nuxt.js", "TypeScript", "React", "Next.js", "IA", "Python"],
  },
  {
    start: "2024",
    end: null,
    role: "Tech Lead Front-end",
    company: "Manux",
    description:
      "Atuei em mais de 10 projetos de criação e otimização de lojas virtuais, com foco em performance, escalabilidade e experiência do usuário. Na loja WB, elevei as pontuações do Lighthouse Desktop de 66 para 98 em desempenho, de 69 para 96 em acessibilidade e de 92 para 100 em SEO. Liderei e mentorei 3 desenvolvedores, conduzindo code reviews, decisões arquiteturais e planejamento de entregas. Arquitetei aplicações escaláveis utilizando Vue.js, Nuxt.js e TypeScript, incluindo projetos de Headless Commerce integrados a APIs e serviços de back-end. Implementei estratégias de tracking com Google Tag Manager e GA4, configurando eventos personalizados para acompanhar a jornada de compra e analisar o comportamento dos usuários. Também monitorei erros em produção com Sentry, priorizando e corrigindo falhas que impactavam a conversão das lojas. Além disso, estruturei a utilização de agentes de IA no time, desenvolvendo Skills, Rules e MCP compartilhados para apoiar atividades de code review, refatoração e análise de código, padronizando e otimizando o fluxo de desenvolvimento.",
    tags: ["Vue.js", "Nuxt.js", "TypeScript", "Headless", "IA"],
  },
  {
    start: "2022",
    end: "2024",
    role: "Front-end engineer",
    company: "Agrada Digital.",
    description:
      "Atuei no suporte e na evolução contínua de mais de 30 lojas virtuais nas plataformas VTEX, Linx Commerce, Nuvemshop, Shopify e Uappi, desenvolvendo novas funcionalidades, componentes e correções. Trabalhei na otimização de performance e SEO técnico, aprimorando o carregamento de imagens e scripts, além de implementar melhorias nos Core Web Vitals. Desenvolvi layouts responsivos para lojas virtuais, incluindo homepages, vitrines, categorias e páginas de produtos, utilizando Vue.js, Nuxt.js e TypeScript, com foco em conversão e experiência mobile. Realizei customizações de checkout e componentes nativos da VTEX com JavaScript, CSS e scripts próprios. Também implementei carrosséis, banners e vitrines dinâmicas utilizando Swiper, adaptando componentes e temas às necessidades de diferentes plataformas de e-commerce.",
    tags: ["E-commerce", "SEO", "Performance", "Marketing", "GTM"],
  },
  {
    start: "2021",
    end: "2022",
    role: "Front End Developer",
    company: "Agência HardCore",
    description:
      "Responsável pela criação e desenvolvimento de layouts de páginas web responsivos, seguindo as melhores práticas de design de interface e experiência do usuário. Atuação na implementação de códigos HTML, CSS e JavaScript de alta qualidade, garantindo funcionalidade, organização, eficiência e compatibilidade das aplicações. Aplicação de técnicas de SEO para aprimorar a visibilidade e o posicionamento dos sites nos resultados de pesquisa. Colaboração com diferentes membros da equipe para assegurar a integração adequada entre o front-end, back-end e demais áreas da loja virtual, contribuindo para o cumprimento de prazos e orçamento dos projetos. Atuação também na otimização do desempenho das páginas, incluindo melhorias na velocidade de carregamento, tempo de resposta, estabilidade e escalabilidade das aplicações.",
    tags: ["E-commerce", "SEO", "Performance", "Marketing", "GTM"],
  },
];
