import { fold, matches, terms } from './filter.mjs';
const $ = (id: string) => document.getElementById(id);
const root = document.documentElement;
const theme = $('theme')!;
const status = $('notice')!;
let dismiss: number;
function notify(message: string) {
  status.textContent = message;
  clearTimeout(dismiss);
  dismiss = window.setTimeout(() => {status.textContent = ''}, 2600);
}
function syncTheme() {
  const isDark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}
syncTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try {localStorage.setItem('journal-theme', root.dataset.theme)} catch {}
});
const key = 'alamsyah-saved-v1';
const readSaved = ():Set<string> => {
  try {
    const ids: unknown=JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(ids) ? ids.filter(x => typeof x === 'string') : []);
  } catch {return new Set()}
};
let saved = readSaved();
let temporary = false;
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-save]')];
const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const query = $('search') as HTMLInputElement | null;
const entries = [...document.querySelectorAll<HTMLElement>('[data-entry]')].map(el => ({
  el, id:el.dataset.entry!, category:el.dataset.category!, normalized:fold(el.dataset.search!)
}));
let selected = 'All notes';
function filterList() {
  if (!query || !entries.length) return;
  const words = terms(query.value);
  let n = 0;
  for(const f of filters) f.setAttribute('aria-pressed', String(f.dataset.filter===selected));
  for(const entry of entries) {
    entry.el.hidden = !matches(entry,selected,words,saved);
    if(!entry.el.hidden) n++;
  }
  $('results')!.textContent = n + (n===1?' note':' notes');
  const empty=$('empty')!;
  empty.hidden=n!==0;
  if(!n) {
    const none=selected==='Saved' && saved.size===0;
    empty.querySelector('h2')!.textContent = none ? 'No saved notes yet' : 'No matching notes';
    empty.querySelector('p')!.textContent = none ?
      'Use the bookmark beside a note to keep it in this browser.' : 'Try a shorter search or a different topic.';
  }
}
function syncSaved() {
  for(const btn of buttons) {
    const on=saved.has(btn.dataset.save!);
    btn.setAttribute('aria-pressed',String(on));
    btn.title=on?'Remove from saved':'Save on this device';
    btn.setAttribute('aria-label',(on?'Unsave ':'Save ')+btn.dataset.title);
  }
  filterList();
}
function readLocation() {
  if(!query) return;
  const params=new URLSearchParams(location.search);
  selected=filters.find(f=>f.dataset.filter===params.get('topic'))?.dataset.filter || 'All notes';
  query.value=(params.get('q') || '').slice(0,100);
  filterList();
}
function update() {
  if(!query)return;
  const url=new URL(location.href);
  if(selected==='All notes')url.searchParams.delete('topic');
  else url.searchParams.set('topic',selected);
  if(query.value.trim())url.searchParams.set('q',query.value.trim());
  else url.searchParams.delete('q');
  history.replaceState(null,'',url);
  filterList();
}
readLocation();
syncSaved();
window.addEventListener('storage',()=>{if(!temporary){saved=readSaved();syncSaved()}});
window.addEventListener('pageshow',()=>{if(!temporary)saved=readSaved();readLocation();syncSaved()});
window.addEventListener('popstate',readLocation);
for(const btn of buttons)btn.addEventListener('click',()=>{
  const id=btn.dataset.save!;
  const removed=saved.delete(id);
  if(!removed) saved.add(id);
  try {localStorage.setItem(key,JSON.stringify([...saved]))} catch {temporary=true}
  syncSaved();
  notify(removed?'Removed from saved':temporary?'Saved for this page only':'Note saved in this browser');
  if(removed && selected==='Saved')filters.find(f=>f.dataset.filter==='Saved')?.focus({preventScroll:true});
});
for(const f of filters) f.addEventListener('click',()=>{selected=f.dataset.filter!;update()});
query?.addEventListener('input',update);
$('reset')?.addEventListener('click',()=>{
  selected='All notes';
  if(query) query.value='';
  update(); filters[0]?.focus();
});
if(query) document.addEventListener('keydown',(e)=>{
  if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  if(e.key==='/' && document.activeElement!==query){e.preventDefault();query.focus()}
  if(e.key==='Escape' && document.activeElement===query){query.value='';query.blur();update()}
});
const back=$('return-notes') as HTMLAnchorElement | null;
if(back && document.referrer) {
  const prev=new URL(document.referrer);
  if(prev.origin===location.origin && prev.pathname==='/' && prev.search){
    back.href='/'+prev.search+'#notes';back.lastChild!.textContent='Back to results';
  }
}
$('copy-link')?.addEventListener('click',async()=>{
  try {await navigator.clipboard.writeText(location.href);notify('Link copied')}
  catch {window.prompt('Copy the link to this note',location.href)}
});
