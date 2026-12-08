import { prefetchDNS } from "react-dom";
import ConfettiEffect from "./ConfettiEffect";

// Incremental Static Regeneration (ISR): o HTML é gerado e servido estaticamente em <10ms (TTFB quase instantâneo)
// e revalidado em segundo plano a cada 60 segundos, sem bloquear os visitantes da página.
export const revalidate = 60;

const FALLBACK_TOTAL = 32045;

async function fetchTabNewsTotalContents() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 60 },
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          "User-Agent": "CloneTabNews/1.0 (Next.js)",
        },
      },
    );

    clearTimeout(timeout);

    if (response.ok) {
      const totalRows = response.headers.get("x-pagination-total-rows");
      if (totalRows) {
        const parsed = Number(totalRows);
        if (!Number.isNaN(parsed) && parsed > 0) {
          return parsed;
        }
      }
    } else {
      console.warn(
        `API TabNews retornou status ${response.status}. Utilizando valor de fallback: ${FALLBACK_TOTAL}`,
      );
    }
  } catch (error) {
    console.warn(
      "Não foi possível obter dados frescos da API do TabNews. Utilizando valor de fallback:",
      error.message,
    );
  }

  return FALLBACK_TOTAL;
}

// Elevação de elemento estático (rendering-hoist-jsx) para evitar recriação do nó SVG
const externalLinkIcon = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

export default async function Home() {
  // Antecipa resolução DNS do domínio oficial para clique imediato (rendering-resource-hints)
  prefetchDNS("https://www.tabnews.com.br");

  const totalContents = await fetchTabNewsTotalContents();

  return (
    <>
      <ConfettiEffect />
      <main className="container">
        <section className="card">
          <div className="badge">
            <span>🚧 Página temporariamente quebrada</span>
          </div>

          <h1 className="message">
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia em precisa consumir
            conteúdos com valor concreto
          </h1>

          <div className="metric-box">
            <span className="metric-label">
              Total de conteúdos publicados no TabNews
            </span>
            <div className="metric-value-container">
              <span className="metric-value">
                {totalContents.toLocaleString("pt-BR")}
              </span>
              <span className="metric-unit">publicações</span>
            </div>
            <span className="metric-source">
              <span className="status-dot"></span>
              Sincronizado com a API pública do TabNews
            </span>
          </div>

          <div className="actions">
            <a
              href="https://www.tabnews.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="button-link"
            >
              Acessar site oficial
              {externalLinkIcon}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
