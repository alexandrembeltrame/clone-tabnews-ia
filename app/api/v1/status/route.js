import { Client } from "pg";

export async function GET() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    connectionTimeoutMillis: 5_000,
  });

  try {
    await client.connect();
    const { rows } = await client.query(`
      SELECT
        split_part(current_setting('server_version'), ' ', 1) AS version,
        current_setting('max_connections')::int AS max_connections,
        (
          SELECT count(*)::int
          FROM pg_stat_activity
          WHERE datname = current_database()
        ) AS opened_connections
    `);

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: { database: rows[0] },
    });
  } finally {
    await client.end();
  }
}
