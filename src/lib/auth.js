import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("sebaBondhuDB");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "https://sebabondhu-client-bgr7.vercel.app",
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  trustedOrigins: [
    "http://localhost:3000",
    "https://sebabondhu-client-bgr7.vercel.app",
  ],
});