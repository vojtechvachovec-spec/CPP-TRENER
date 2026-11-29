// Všech 32 speciálních znaků ASCII a jejich kombinace na CZ a EN klávesnici
// Fyzické ID kláves odpovídá českému rozložení na školních klávesnicích
export const CHAR_MAP = {
  // Závorky
  '(': { cz: { keys: ['Shift', ')'], label: 'Shift + )' }, en: { keys: ['Shift', '9'], label: 'Shift + 9' } },
  ')': { cz: { keys: [')'], label: 'Klávesa ) (vedle 0)' }, en: { keys: ['Shift', '0'], label: 'Shift + 0' } },
  '[': { cz: { keys: ['AltGr', 'F'], label: 'AltGr + F' }, en: { keys: ['Ú'], label: 'Klávesa Ú (vedle P)' } },
  ']': { cz: { keys: ['AltGr', 'G'], label: 'AltGr + G' }, en: { keys: [')'], label: 'Klávesa ) (vedle Ú)' } },
  '{': { cz: { keys: ['AltGr', 'B'], label: 'AltGr + B' }, en: { keys: ['Shift', 'Ú'], label: 'Shift + Ú' } },
  '}': { cz: { keys: ['AltGr', 'N'], label: 'AltGr + N' }, en: { keys: ['Shift', ')'], label: 'Shift + )' } },

  // Konec příkazu a porovnání
  ';': { cz: { keys: [';'], label: 'Klávesa ; (pod Esc)' }, en: { keys: ['Ů'], label: 'Klávesa Ů (vedle L)' } },
  ':': { cz: { keys: ['Shift', '.'], label: 'Shift + .' }, en: { keys: ['Shift', 'Ů'], label: 'Shift + Ů' } },
  '<': { cz: { keys: ['AltGr', ','], label: 'AltGr + ,' }, en: { keys: ['Shift', ','], label: 'Shift + ,' } },
  '>': { cz: { keys: ['AltGr', '.'], label: 'AltGr + .' }, en: { keys: ['Shift', '.'], label: 'Shift + .' } },
  '=': { cz: { keys: ['='], label: 'Klávesa = (vedle %)' }, en: { keys: ['='], label: 'Klávesa = (vedle -)' } },
  '!': { cz: { keys: ['Shift', '§'], label: 'Shift + §' }, en: { keys: ['Shift', '+'], label: 'Shift + 1 (+)' } },

  // Operátory
  '+': { cz: { keys: ['+'], label: 'Klávesa + (1 bez Shiftu)' }, en: { keys: ['Shift', '='], label: 'Shift + =' } },
  '-': { cz: { keys: ['-'], label: 'Klávesa - (vedle .)' }, en: { keys: ['='], label: 'Klávesa = (vedle 0)' } },
  '*': { cz: { keys: ['AltGr', '-'], label: 'AltGr + -' }, en: { keys: ['Shift', '8'], label: 'Shift + 8 (á)' } },
  '/': { cz: { keys: ['Shift', 'Ú'], label: 'Shift + Ú' }, en: { keys: ['-'], label: 'Klávesa - (vedle .)' } },
  '%': { cz: { keys: ['Shift', '='], label: 'Shift + =' }, en: { keys: ['Shift', '5'], label: 'Shift + 5 (ř)' } },
  '?': { cz: { keys: ['Shift', ','], label: 'Shift + ,' }, en: { keys: ['Shift', '-'], label: 'Shift + -' } },
  ',': { cz: { keys: [','], label: 'Klávesa ,' }, en: { keys: [','], label: 'Klávesa ,' } },
  '.': { cz: { keys: ['.'], label: 'Klávesa .' }, en: { keys: ['.'], label: 'Klávesa .' } },

  // Řetězce a direktivy
  '"': { cz: { keys: ['Shift', 'Ů'], label: 'Shift + Ů' }, en: { keys: ['Shift', '§'], label: 'Shift + §' } },
  "'": { cz: { keys: ['Shift', '¨'], label: 'Shift + ¨' }, en: { keys: ['§'], label: 'Klávesa § (vedle Ů)' } },
  '#': { cz: { keys: ['AltGr', 'X'], label: 'AltGr + X' }, en: { keys: ['Shift', '3'], label: 'Shift + 3 (š)' } },
  '\\': { cz: { keys: ['AltGr', 'Q'], label: 'AltGr + Q' }, en: { keys: ['¨'], label: 'Klávesa ¨ (nad Enterem)' } },

  // Logika a bity
  '&': { cz: { keys: ['AltGr', 'C'], label: 'AltGr + C' }, en: { keys: ['Shift', '7'], label: 'Shift + 7 (ý)' } },
  '|': { cz: { keys: ['AltGr', 'W'], label: 'AltGr + W' }, en: { keys: ['Shift', '¨'], label: 'Shift + ¨' } },
  '^': { cz: { keys: ['AltGr', '3', 'Space'], label: '1. AltGr + Š (3), 2. Mezerník', dead: true }, en: { keys: ['Shift', '6'], label: 'Shift + 6 (ž)' } },
  '~': { cz: { keys: ['AltGr', '+'], label: 'AltGr + + (klávesa 1)' }, en: { keys: ['Shift', ';'], label: 'Shift + ; (pod Esc)' } },

  // Zbytek (@ $ _ `)
  '@': { cz: { keys: ['AltGr', 'V'], label: 'AltGr + V' }, en: { keys: ['Shift', '2'], label: 'Shift + 2 (ě)' } },
  '$': { cz: { keys: ['AltGr', 'Ů'], label: 'AltGr + Ů' }, en: { keys: ['Shift', '4'], label: 'Shift + 4 (č)' } },
  '_': { cz: { keys: ['Shift', '-'], label: 'Shift + -' }, en: { keys: ['Shift', '='], label: 'Shift + = (vedle 0)' } },
  '`': { cz: { keys: ['AltGr', '7', 'Space'], label: '1. AltGr + Ý (7), 2. Mezerník', dead: true }, en: { keys: [';'], label: 'Klávesa ; (pod Esc)' } },
};

// 7 lekcí podle zadání (dohromady pokrývají všech 32 znaků)
export const LESSONS_MODE_1 = [
  { id: 'zavorky', title: '1. Závorky', chars: ['(', ')', '[', ']', '{', '}'] },
  { id: 'porovnani', title: '2. Konec příkazu a porovnání', chars: [';', ':', '<', '>', '=', '!'] },
  { id: 'operatory', title: '3. Operátory', chars: ['+', '-', '*', '/', '%', '?', ',', '.'] },
  { id: 'retezce', title: '4. Řetězce a direktivy', chars: ['"', "'", '#', '\\'] },
  { id: 'logika', title: '5. Logika a bity', chars: ['&', '|', '^', '~'] },
  { id: 'zbytek', title: '6. Zbytek (@ $ _ `)', chars: ['@', '$', '_', '`'] },
  { id: 'mix', title: '7. Mix všech 32 znaků', chars: Object.keys(CHAR_MAP) },
];