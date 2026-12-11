import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a hora atual e o estado do banco de dados", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const depois = Date.now();

    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const updatedAt = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(updatedAt.toISOString());
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(depois + 1000);

    const { database } = corpo.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    expect(Number.isInteger(database.opened_connections)).toBe(true);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});

describe("GET /api/v1/status (teste sem expect, de propósito)", () => {
  test("só faz a requisição e não confere nada", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
