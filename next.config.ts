import type { NextConfig } from "next";

/*
 * Content-Security-Policy em modo Report-Only: o navegador só REGISTRA no console o que violaria
 * a política, sem bloquear nada. É o passo seguro antes de uma CSP de verdade, porque uma política
 * incompleta quebraria GA4, Clarity ou os scripts inline que o Next injeta.
 * Quando o console de produção ficar limpo, troque a chave por "Content-Security-Policy".
 * 'unsafe-inline' em script-src: páginas estáticas não têm nonce por requisição.
 */
const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  // Não anuncia a stack no cabeçalho `X-Powered-By`.
  poweredByHeader: false,
  images: {
    // AVIF primeiro (menor), WebP como fallback. As fontes originais ficam em public/images.
    formats: ["image/avif", "image/webp"],
  },
  // Cabeçalhos de segurança em todas as rotas. A Vercel já envia HSTS; estes ela não envia.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Impede o navegador de "adivinhar" o tipo de um arquivo e executá-lo como script.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // O site não precisa ser embutido em <iframe> de terceiros (defesa contra clickjacking).
          { key: "X-Frame-Options", value: "DENY" },
          // Para outros sites vai só a origem, nunca o caminho completo.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // O portfolio não usa câmera, microfone nem localização: nega também para scripts de terceiros.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
        ],
      },
    ];
  },
};

export default nextConfig;
