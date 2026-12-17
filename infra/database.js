import { Client } from "pg";

async function query(queryObject) {
  let client;

  try {
    client = await getNewClient();
    const result = await client.query(queryObject);
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  } finally {
    await client?.end();
  }
}

async function getNewClient() {
  const client = new Client(getClientConfig());

  await client.connect();
  return client;
}

function getClientConfig() {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const ssl = getSSLValues(databaseUrl);

  if (databaseUrl) {
    return {
      connectionString: databaseUrl,
      ssl,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5432,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl,
  };
}

function getSSLValues(databaseUrl) {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (process.env.POSTGRES_SSL === "false") {
    return false;
  }

  if (process.env.POSTGRES_SSL === "true") {
    return true;
  }

  const host = getHost(databaseUrl);
  const isLocalHost =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "[::1]";

  if (isLocalHost) {
    return false;
  }

  return process.env.NODE_ENV === "production" || Boolean(databaseUrl);
}

function getHost(databaseUrl) {
  if (databaseUrl) {
    try {
      return new URL(databaseUrl).hostname;
    } catch {
      return undefined;
    }
  }

  return process.env.POSTGRES_HOST;
}

const database = {
  query,
  getNewClient,
};

export default database;
