// NFKC handles half-width kana. Match katakana to hiragana without losing dakuten.
export const fold = (text) => text.normalize('NFKC')
  .replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC')
  .toLowerCase().replaceAll('ß','ss');
export function matches({id, category, normalized}, selected, words, saved) {
  const inGroup = selected === 'All notes' ||
    (selected === 'Saved' ? saved.has(id) : category === selected);
  return inGroup && words.every(word => normalized.includes(word));
}
export const terms = (q) => fold(q).trim().split(/\s+/).filter(Boolean);

