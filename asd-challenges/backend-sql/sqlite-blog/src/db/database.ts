import { DatabaseSync } from "node:sqlite";
import type { SQLInputValue, StatementResultingChanges } from "node:sqlite";
import path from "path";

const DB_FILE = path.join(process.cwd(), "db", "blog.db");

type TParams = Record<string, SQLInputValue>;

let db: DatabaseSync | null = null;

export function connectDB(): DatabaseSync {
	db = new DatabaseSync(DB_FILE);

	db.exec(`
    CREATE TABLE IF NOT EXISTS blog_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      teaser TEXT NOT NULL,
      author TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      image TEXT NOT NULL,
      content TEXT NOT NULL
    )
  `);

	return db;
}

function getDB(): DatabaseSync {
	if (!db) {
		throw new Error("Database not connected. Call connectDB() first.");
	}
	return db;
}

export function queryOne<T>(sql: string, params: TParams = {}): T | undefined {
	return getDB().prepare(sql).get(params) as T | undefined;
}

export function queryAll<T>(sql: string, params: TParams = {}): T[] {
	return getDB().prepare(sql).all(params) as T[];
}

export function execute(sql: string, params: TParams = {}): StatementResultingChanges {
	return getDB().prepare(sql).run(params);
}

export function closeDB(): void {
	if (db) {
		db.close();
		db = null;
	}
}
