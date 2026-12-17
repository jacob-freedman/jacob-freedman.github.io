// Helpers shared by the list pages and the per-entry pages.

import { getCollection, type CollectionEntry } from 'astro:content';

type Kind = 'notes' | 'essays';

// True while running `npm run dev`, false for `npm run build`.
const isDev = import.meta.env.DEV;

// All entries of one kind, drafts removed from the public build,
// newest first.
export async function getPublished<K extends Kind>(kind: K): Promise<CollectionEntry<K>[]> {
  const entries = await getCollection(kind, ({ data }) => isDev || !data.draft);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
