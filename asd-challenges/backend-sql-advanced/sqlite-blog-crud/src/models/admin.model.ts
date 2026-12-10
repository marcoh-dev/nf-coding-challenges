import { execute, queryAll } from "../db/database";
import { IBlogEntry } from "./types";
import { slugify } from "../utils/slugify";

export async function getAllBlogEntries(): Promise<IBlogEntry[]> {
	return queryAll<IBlogEntry>("SELECT * FROM blog_entries");
}

export async function getBlogEntryBySlug(slug: string): Promise<IBlogEntry | undefined> {
	const entries = queryAll<IBlogEntry>("SELECT * FROM blog_entries");
	return entries.find((entry) => slugify(entry.title) === slug);
}

export async function createBlogEntry(
	entry: Omit<IBlogEntry, "id" | "createdAt">,
): Promise<number> {
	const result = execute(
		`INSERT INTO blog_entries (title, teaser, author, createdAt, image, content)
	 VALUES (@title, @teaser, @author, @createdAt, @image, @content)`,
		{
			"@title": entry.title,
			"@teaser": entry.teaser,
			"@author": entry.author,
			"@createdAt": Math.floor(Date.now() / 1000),
			"@image": entry.image,
			"@content": entry.content,
		},
	);
	return Number(result.lastInsertRowid);
}

export async function updateBlogEntry(
	id: number,
	entry: Omit<IBlogEntry, "id" | "createdAt">,
): Promise<void> {
	execute(
		`UPDATE blog_entries
     SET title = @title, teaser = @teaser, author = @author, image = @image, content = @content
     WHERE id = @id`,
		{
			"@title": entry.title,
			"@teaser": entry.teaser,
			"@author": entry.author,
			"@image": entry.image,
			"@content": entry.content,
			"@id": id,
		},
	);
}

export async function deleteBlogEntry(id: number): Promise<void> {
	execute(`DELETE FROM blog_entries WHERE id = @id`, { "@id": id });
}
