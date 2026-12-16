// Sobe o build de produção (`next start`) antes dos testes e o desliga no fim.
// O banco precisa estar no ar: o script `npm test` roda `services:up` antes.
// O build em si é feito pelo script `npm test`, antes do Vitest rodar.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const BINARIO_NEXT = require.resolve("next/dist/bin/next");
const TEMPO_LIMITE_MS = 30000;

function encontrarPortaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(
        `O servidor encerrou com código ${processo.exitCode} antes de ficar pronto.`,
      );
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS} ms.`);
}

export default async function iniciarServidor({ provide }) {
  // `next start` roda em modo produção e não lê o .env.development sozinho.
  // Carregamos aqui para o servidor (que herda o process.env) achar o banco.
  process.loadEnvFile(".env.development");

  const porta = await encontrarPortaLivre();
  const urlBase = `http://localhost:${porta}`;

  const processo = spawn(
    process.execPath,
    [BINARIO_NEXT, "start", "-p", String(porta)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  const desligar = () =>
    new Promise((resolve) => {
      if (processo.exitCode !== null || processo.signalCode !== null) {
        return resolve();
      }
      processo.once("exit", () => resolve());
      processo.kill("SIGTERM");
    });

  try {
    await aguardarServidor(urlBase, processo);
  } catch (erro) {
    await desligar();
    throw erro;
  }

  provide("urlBase", urlBase);

  return desligar;
}
