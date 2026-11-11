/** Bloco de dados estruturados. Server Component: o JSON-LD já sai no HTML inicial. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify não escapa "<"; o replace impede que um texto do conteúdo feche a tag <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
