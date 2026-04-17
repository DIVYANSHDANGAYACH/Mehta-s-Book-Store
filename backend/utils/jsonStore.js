import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { fileURLToPath } from "url";
import seedBooks from "../data/seedBooks.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "..", "data");

const filePaths = {
  users: path.join(dataDir, "users.json"),
  books: path.join(dataDir, "books.json"),
  orders: path.join(dataDir, "orders.json"),
  carts: path.join(dataDir, "carts.json")
};

const defaultData = {
  users: [],
  books: seedBooks,
  orders: [],
  carts: []
};

const ensureDataFiles = async () => {
  await fs.mkdir(dataDir, { recursive: true });
  for (const key of Object.keys(filePaths)) {
    const filePath = filePaths[key];
    try {
      await fs.access(filePath);
    } catch {
      await fs.writeFile(filePath, JSON.stringify(defaultData[key], null, 2), "utf8");
    }
  }
};

const readCollection = async (name) => {
  await ensureDataFiles();
  const raw = await fs.readFile(filePaths[name], "utf8");
  return JSON.parse(raw || "[]");
};

const writeCollection = async (name, data) => {
  await ensureDataFiles();
  await fs.writeFile(filePaths[name], JSON.stringify(data, null, 2), "utf8");
};

const makeId = () => randomUUID();

export { ensureDataFiles, readCollection, writeCollection, makeId };
