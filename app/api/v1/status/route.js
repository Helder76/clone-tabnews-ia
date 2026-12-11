import database from "../../../../infra/database.js";

export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const resultadoVersao = await database.query("SHOW server_version;");
  const resultadoMaxConexoes = await database.query("SHOW max_connections;");
  const resultadoConexoesAbertas = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "16.0", // ERRADO DE PROPÓSITO: deveria ser resultadoVersao.rows[0].server_version
        max_connections: Number(resultadoMaxConexoes.rows[0].max_connections),
        opened_connections: resultadoConexoesAbertas.rows[0].total,
      },
    },
  });
}
