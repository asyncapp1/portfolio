/** Splits "Flutter (Riverpod), Go, AWS (Cognito, Lambda)" on top-level commas only. */
export const splitTech = (tech?: string): string[] => {
  if (!tech) return [];
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of tech) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "07 2020 -- 07 2024" → "Jul 2020 – Jul 2024"; "Feb 2024 - Present" → "Feb 2024 – Present". */
export const formatDates = (d: string) =>
  d
    .replace(/\b(0?[1-9]|1[0-2])\s+((?:19|20)\d{2})\b/g, (_, m, y) => `${MONTHS[Number(m) - 1]} ${y}`)
    .replace(/\s*[-–]{1,2}\s*/g, ' – ')
    .replace(/\s+/g, ' ')
    .trim();

/** "https://www.example.com/" → "example.com" */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
