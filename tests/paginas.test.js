import { describe, expect, inject, test, vi } from "vitest";

vi.mock("pg");

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra o aviso de “Em construção”", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);

    const html = await resposta.text();
    expect(html).toContain("Em construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});

describe("Erro proposital", () => {
  test("tem um expect que nunca é executado", () => {
    const itens = [];
    itens.forEach((item) => expect(item).toBeDefined());
  });
});
