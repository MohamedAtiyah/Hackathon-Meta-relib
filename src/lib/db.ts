import Dexie, { type Table } from "dexie";
import type { Folder, Page, PageType, Preset, Source, Suggestion } from "./schemas";
import { START_HERE } from "./starthere";

export class RelibDB extends Dexie {
  folders!: Table<Folder, string>;
  pages!: Table<Page, string>;
  presets!: Table<Preset, string>;
  sources!: Table<Source & { updatedAt?: number }, string>;
  suggestions!: Table<Suggestion, [string, string]>;
  cache!: Table<{ key: string; value: unknown }, string>;

  constructor(name: string) {
    super(name);
    this.version(1).stores({
      folders: "id",
      pages: "id, folderId",
      sources: "id",
      suggestions: "[pageId+sourceId], folderId, pageId",
      cache: "key",
    });
    this.version(2).stores({ presets: "id" });
  }
}

// Everything lives in this browser's IndexedDB; nothing is sent to a server for storage.
export const db = new RelibDB("relib-demo");

export async function sha256(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function cached<T>(input: unknown, run: () => Promise<T>): Promise<T> {
  const key = await sha256(JSON.stringify(input));
  const hit = await db.cache.get(key);
  if (hit) return hit.value as T;
  const value = await run();
  await db.cache.put({ key, value });
  return value;
}

export async function createPage(folderId: string, type: PageType = "notes", title = "", editorState = "", plainText = "") {
  const id = crypto.randomUUID();
  await db.pages.add({ id, folderId, type, title, editorState, plainText, createdAt: Date.now(), updatedAt: Date.now() });
  return id;
}

export async function createFolder(name: string) {
  const id = crypto.randomUUID();
  await db.folders.add({ id, name, lastOpenedAt: Date.now(), createdAt: Date.now() });
  return id;
}

// A new workspace starts with one folder holding the Start here page.
export async function createStarter() {
  const folderId = await createFolder("Getting started");
  const id = await createPage(folderId, "notes", START_HERE.title, START_HERE.editorState, START_HERE.plainText);
  // marked as read, so opening the guide never spends a visitor's AI calls
  await db.pages.update(id, { analysedText: `${START_HERE.title}\n${START_HERE.plainText}` });
  return id;
}

export const treeKey = (folderId: string) => `tree:${folderId}`;
