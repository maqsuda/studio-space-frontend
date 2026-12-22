import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { nextCookies } from "better-auth/next-js";

const mongoUri =
  process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/studio-space";
const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
const isProduction = process.env.NODE_ENV === "production";
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const googleEnabled = Boolean(googleClientId && googleClientSecret);

const client = new MongoClient(mongoUri);
const db = client.db("studioSpace");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL,
  // Dev trusts localhost ports because `next dev` may fall back to 3001/3002.
  trustedOrigins: isProduction
    ? [baseURL]
    : [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
      ],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  // Google is only registered when both credentials are present, so local dev
  // and builds keep working before OAuth is configured.
  socialProviders: googleEnabled
    ? {
        google: {
          clientId: googleClientId as string,
          clientSecret: googleClientSecret as string,
        },
      }
    : {},
  // Email/password accounts are created without a verification step, so trust
  // Google's verified email and allow it to link to an existing account.
  account: googleEnabled
    ? {
        accountLinking: {
          enabled: true,
          trustedProviders: ["google"],
          requireLocalEmailVerified: false,
        },
      }
    : undefined,
  plugins: [nextCookies()],
});
