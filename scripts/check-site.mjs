import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fold, terms, matches } from '../src/lib/filter.mjs';

const read = path => readFileSync(join('dist',path),'utf8');
const homepage = read('index.html');
const rss = read('rss.xml');
const map = read('sitemap.xml');
const ids = [...homepage.matchAll(/<article\b[^>]*data-entry="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate note ID');
assert.equal((rss.match(/<item>/g)||[]).length,ids.length,'RSS count');
assert.equal((map.match(/<loc>/g)||[]).length,ids.length+2,'Sitemap count');
assert.ok(homepage.includes('https://alamsyah10.github.io/optimization-portfolio/'));
assert.ok(homepage.includes('id="search"'));
for(const id of ids) {
  const path='/notes/'+id.split('/').map(encodeURIComponent).join('/')+'/';
  assert.ok(homepage.includes('href="'+path+'"'),path);
  assert.ok(rss.includes(path+'</link>'),path);
  assert.ok(map.includes(path+'</loc>'),path);
  assert.ok(read(decodeURIComponent(path)+'index.html').includes('id="copy-link"'),path);
}
const files = readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('.html'));
assert.ok(files.includes('404.html'), 'Missing dist/404.html');
assert.ok(files.includes(join('about', 'index.html')), 'Missing dist/about/index.html');
for(const file of files){
  const html=read(file);
  assert.match(html,/<h1[\s>]/,file);
  assert.match(html,/<title>.+<\/title>/,file);
  for(const [,url] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)){
    const {pathname,hash} = new URL(url,'https://example.org');
    const target=decodeURIComponent(pathname)+(pathname.endsWith('/')?'index.html':'');
    assert.ok(existsSync(join('dist',target)),file+' -> '+target);
    if(hash)assert.ok(read(target).includes('id="'+decodeURIComponent(hash.slice(1))+'"'),url);
  }
}
assert.ok(homepage.includes('data-filter="Japanese"'));
const example={id:'jp',category:'Japanese',normalized:fold('確認 かくにん kakunin がくせい')};
for (const q of ['確認','かくにん','カクニン','ｶｸﾆﾝ','Kakunin','ガクセイ']) {
  assert.ok(matches(example,'Japanese',terms(q),new Set()),q);
}
assert.ok(!matches(example,'German',[],new Set()));
assert.ok(!matches(example,'Japanese',terms('かくせい'),new Set()));
const sample={id:'check',category:'Engineering',normalized:fold('Pingmori worker on Straße in Köln')};
const saved=new Set(['check']);
assert.ok(matches(sample,'All notes',terms('  STRASSE köln '),new Set()));
assert.ok(matches(sample,'Engineering',terms('Worker PINGMORI'),new Set()));
assert.ok(!matches(sample,'German',[],saved));
assert.ok(!matches(sample,'Saved',[],new Set()));
assert.ok(matches(sample,'Saved',terms('Koln'),saved));
assert.ok(!matches(sample,'Saved',terms('pingmori banana'),saved));
console.log('Checked '+files.length+' HTML pages, '+ids.length+' notes, local links, RSS, sitemap and search filters.');

