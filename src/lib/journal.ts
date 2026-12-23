import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'blog'>;
export const site = {
  name: 'Alamsyah Imanudin',
  title: 'Learning journal',
  description: 'Notes on software engineering, German, Japanese, and everyday life in Japan by Alamsyah Imanudin.',
  portfolio: 'https://alamsyah10.github.io/optimization-portfolio/',
  github: 'https://github.com/alamsyah10',
  linkedin: 'https://www.linkedin.com/in/alamsyah-imanudin/',
};
export { topics } from './topics.mjs';
const images = { German: 'town', Japanese: 'station', Engineering: 'computer', Life: 'journal' };
export const artwork = (note: Note) => '/images/' + (note.data.illustration || images[note.data.topic]) + '.webp';
export const pathFor = (note: Note) => '/notes/' + note.id.split('/').map(encodeURIComponent).join('/') + '/';
export const displayDate = (date: Date) => date.toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
export function readTime(note: Note) {
  const text = (note.body || '').replace(/<[^>]+>/g, ' ');
  const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]/gu;
  const characters = text.match(japanese)?.length ?? 0;
  const words = text.replace(japanese, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(characters / 500 + words / 200));
}
export async function listNotes() {
  const list = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return list.sort((a,b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}
