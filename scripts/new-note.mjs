import { writeFileSync } from 'node:fs';

import { topics, languages } from '../src/lib/topics.mjs';

const [rawTitle, topic = 'Life', lang = 'en', ...extra] = process.argv.slice(2);
const title = rawTitle?.trim();
if (!title || !topics.includes(topic) || !languages.includes(lang) || extra.length || /[\r\n]/.test(title)) {
  console.error('Usage: npm run new -- "Note title" Japanese en   (topic: ' + topics.join(', ') + ' / language: ' + languages.join(', ') + ')');
  process.exit(1);
}
const day = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Tokyo'}).format(new Date());
const slug = title.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').normalize('NFC').replaceAll('ß','ss').replace(/['’]/g,'')
  .replace(/[^a-z0-9\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]+/gu,'-').slice(0,80).replace(/^-+|-+$/g,'') || 'note';
const path = 'src/content/blog/' + day + '-' + slug + '.md';
const content = [
  '---', 'title: ' + JSON.stringify(title),
  'description: "One sentence about what I learned."',
  'pubDate: ' + day, 'topic: ' + topic, 'lang: ' + lang, 'tags: []', 'draft: true', '---', '',
  'What did I try today?', '', '## An example', '', 'What will I try next?', ''
].join('\n');
try {
  writeFileSync(path,content,{flag:'wx'});
} catch (e) {
  if (e.code !== 'EEXIST') throw e;
  console.error('A note already exists at ' + path + '. Choose a different title.');
  process.exit(1);
}
console.log('Created ' + path + '\nPreview with npm run dev. Set draft to false when ready.');

