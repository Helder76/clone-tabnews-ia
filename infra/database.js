import { Client } from "pg";

// Quando existe DATABASE_URL (ex.: banco do Neon no Preview da Vercel), ela tem
// preferência sobre as credenciais separadas e a conexão usa SSL. Sem ela,
// usa as credenciais POSTGRES_* do banco local, sem SSL.
function obterConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a fecha no fim, para não deixar
// conexões penduradas no banco.
async function query(consulta) {
  const client = new Client(obterConfiguracao());

  await client.connect();
  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
