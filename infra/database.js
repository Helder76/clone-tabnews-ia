import { Client } from "pg";

// Abre uma conexão por consulta e sempre a fecha no fim, para não deixar
// conexões penduradas no banco.
async function query(consulta) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  await client.connect();
  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
