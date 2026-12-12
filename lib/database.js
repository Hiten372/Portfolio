import { rows } from "./technologies";
import { MongoClient } from "mongodb";
import { projects } from "./projects";

export function collection() {
  globalThis.portfolioClient ??= new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 8000,
    connectTimeoutMS: 8000,
  });
  return globalThis.portfolioClient.db("portfolio").collection("content");
}

export async function readProjects() {
  const doc = await collection().findOne({ _id: "featured" });
  return { projects, revision: 0, technologies: rows, ...doc };
}
