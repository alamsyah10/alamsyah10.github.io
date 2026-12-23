import type { APIRoute } from 'astro';
import { listNotes, pathFor, site } from '../lib/journal';

const xml=(s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const GET:APIRoute = async ({site:base}) => {
  const notes=await listNotes();
  const items=notes.map(note=>{
    const url=xml(new URL(pathFor(note),base).href);
    return `<item><title>${xml(note.data.title)}</title><link>${url}</link><guid>${url}</guid>
      <description>${xml(note.data.description)}</description><category>${xml(note.data.topic)}</category>
      <pubDate>${note.data.pubDate.toUTCString()}</pubDate></item>`;
  });
  const body=`<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0"><channel><title>${xml(site.name)} · ${xml(site.title)}</title>
  <description>${xml(site.description)}</description><link>${base}</link><language>en</language>
  ${items.join('\n')}</channel></rss>`;
  return new Response(body,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
};
