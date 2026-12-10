import { readFileSync } from "fs";
import { connectDB } from "./database";

connectDB().exec(readFileSync("db/blog.db.sql", "utf8"));
