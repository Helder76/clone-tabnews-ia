import { Suspense } from "react";
import Confete from "./components/Confete";

export const dynamic = "force-dynamic";

const API_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

const TEMPO_LIMITE_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(API_CONTEUDOS, {
      cache: "no-store",
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    });
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos agora.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  // Quebra proposital para ver o CI falhar. NÃO FAZER MERGE.
  throw new Error("Home quebrada de propósito");

  return (
    <main>
      <Confete />
      <h1>🚧 Em construção 🚧</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdo
        com valor concreto.
      </p>
      <p className="total">
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
