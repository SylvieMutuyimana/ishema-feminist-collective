import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { randomUUID, randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { z } from 'zod';

export const collections = ['stories', 'events', 'resources', 'opportunities', 'instagram_posts'];
const id = z.string().uuid().optional();
const title = z.string().trim().min(2).max(200);
const tone = z.enum(['purple', 'coral', 'blue', 'gold', 'orange', 'navy']);
const safeLink = z.string().max(1000).refine(v => !v || /^https?:\/\//.test(v) || /^\/media\/[a-z0-9.-]+$/.test(v), 'Use a web link or uploaded file.');
export const schemas = {
 stories: z.object({ id, title, slug: z.string().regex(/^[a-z0-9-]{2,120}$/), category: z.string().min(1).max(80), date_label: z.string().max(60), art: z.number().int().min(0).max(4), excerpt: z.string().max(500), body: z.string().max(20000), is_published: z.boolean().default(true) }),
 events: z.object({ id, title, kind: z.string().min(1).max(60), event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), status: z.enum(['past','upcoming']), tone, description: z.string().max(1000), is_published: z.boolean().default(true) }),
 resources: z.object({ id, title, type: z.string().min(1).max(60), size_label: z.string().max(40), tone, description: z.string().max(1000), file_url: safeLink }),
 opportunities: z.object({ id, title, type: z.string().min(1).max(60), deadline: z.string().max(60), details: z.string().max(2000), is_open: z.boolean(), link: safeLink }),
 instagram_posts: z.object({ id, url: safeLink.refine(v => /^https?:\/\//.test(v)), caption: z.string().max(500) }),
};
export function atomicJson(file, value) {
 mkdirSync(path.dirname(file), { recursive: true });
 const temporary = `${file}.${randomUUID()}.tmp`;
 writeFileSync(temporary, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
 renameSync(temporary, file);
}
export function hashPassword(password, salt = randomBytes(16).toString('hex')) {
 return { salt, hash: scryptSync(password, salt, 64).toString('hex') };
}
export function verifyPassword(password, account) {
 const computed = scryptSync(password, account.salt, 64);
 const expected = Buffer.from(account.hash, 'hex');
 return computed.length === expected.length && timingSafeEqual(computed, expected);
}
export function tokenHash(token) { return createHash('sha256').update(token).digest('hex'); }
export function publicContent(content) {
 const approved = Object.fromEntries(collections.map(k => [k, content[k].filter(row => !['stories','events'].includes(k) || row.is_published === true)]));
 const storyPaths = new Set(approved.stories.map(row => `/stories/${row.slug}`));
 const pages = Object.fromEntries(Object.entries(content.pages ?? {}).filter(([page]) => !page.startsWith('/stories/') || storyPaths.has(page)));
 return { ...approved, pages };
}
export function createStore(root, directory = path.join(root, 'data')) {
 mkdirSync(directory, { recursive: true });
 const contentFile = path.join(directory, 'content.json');
 const privateFile = path.join(directory, 'private.json');
 if (!existsSync(contentFile)) {
  const seed = JSON.parse(readFileSync(path.join(root, 'src/data/site-content.json'), 'utf8'));
  // A fresh clone carries approved uploads in public/media, not ignored data/media.
  for (const match of JSON.stringify(seed).matchAll(/\/media\/([a-z0-9-]+\.(?:png|jpg|webp|gif|pdf))/g)) {
   const source = path.join(root, 'public/media', match[1]);
   const target = path.join(directory, 'media', match[1]);
   if (existsSync(source) && !existsSync(target)) { mkdirSync(path.dirname(target), {recursive:true}); copyFileSync(source, target); }
  }
  atomicJson(contentFile, seed);
 }
 if (!existsSync(privateFile)) atomicJson(privateFile, { account: null, sessions: [], contacts: [], logins: [] });
 return {
  directory,
  read: () => JSON.parse(readFileSync(contentFile, 'utf8')),
  private: () => JSON.parse(readFileSync(privateFile, 'utf8')),
  write: value => atomicJson(contentFile, value),
  writePrivate: value => atomicJson(privateFile, value),
  save(table, input) {
   if (!collections.includes(table)) throw new Error('Unknown content type.');
   const fields = schemas[table].parse(input);
   const content = this.read();
   if (table === 'stories' && content.stories.some(s => s.slug === fields.slug && s.id !== fields.id)) throw new Error('That story URL is already in use.');
   const existing = fields.id ? content[table].find(s => s.id === fields.id) : undefined;
   if (fields.id && !existing) throw new Error('Entry not found.');
   const row = { ...fields, id: fields.id ?? randomUUID(), created_at: existing?.created_at ?? new Date().toISOString() };
   content[table] = existing ? content[table].map(s => s.id === row.id ? row : s) : [row, ...content[table]];
   if (table === 'stories' && existing && existing.slug !== row.slug) {
    const oldPath = `/stories/${existing.slug}`; const newPath = `/stories/${row.slug}`;
    if (content.pages?.[oldPath]) { content.pages[newPath] = content.pages[oldPath]; delete content.pages[oldPath]; }
   }
   this.write(content);
   return { id: row.id };
  },
 };
}
