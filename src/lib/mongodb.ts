import { MongoClient, type Db } from "mongodb";

const mongoUri =
  process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/studio-space";

type MongoCache = {
  client?: MongoClient;
  db?: Db;
};

const globalForMongo = globalThis as typeof globalThis & {
  __studioSpaceMongo?: MongoCache;
};

function getMongo(): { client: MongoClient; db: Db } {
  const existing = globalForMongo.__studioSpaceMongo;
  if (existing?.client && existing.db) {
    return { client: existing.client, db: existing.db };
  }

  const client = new MongoClient(mongoUri);
  const db = client.db("studioSpace");
  globalForMongo.__studioSpaceMongo = { client, db };
  return { client, db };
}

/**
 * Shared server-side MongoDB database handle.
 *
 * The client connects lazily on the first command, so importing this module
 * during a build never requires a running MongoDB instance.
 */
export const mongoDb = getMongo().db;
