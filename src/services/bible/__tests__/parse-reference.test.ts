import { describe, expect, it } from 'vitest';

import { BOOKS } from '@/services/bible/canon';
import { parseReference } from '@/services/bible/parse-reference';

/** "John 3:16-18" style summary of what was understood. */
function read(text: string): string | null {
  const r = parseReference(text);
  if (!r) return null;
  if (!r.range) {
    return `${r.bookId} ${r.chapter}${r.endChapter > r.chapter ? `-${r.endChapter}` : ''}`;
  }
  const { start, end } = r.range;
  return `${start.bookId} ${start.chapter}:${start.verse}-${end.chapter}:${end.verse}`;
}

describe('parseReference', () => {
  it.each([
    ['John 3:16', 'John 3:16-3:16'],
    ['john 3:16-18', 'John 3:16-3:18'],
    ['John 3:16–18', 'John 3:16-3:18'],
    ['Isaiah 52:13 - 53:12', 'Isa 52:13-53:12'],
    ['jn 3 16', 'John 3:16-3:16'],
    ['Juan 3.16', 'John 3:16-3:16'],
    ['1 cor 13', '1Cor 13'],
    ['1cor13:4-7', '1Cor 13:4-13:7'],
    ['First Corinthians 13:4', '1Cor 13:4-13:4'],
    ['1 Jn 4:8', '1John 4:8-4:8'],
    ['Psalm 23', 'Ps 23'],
    ['salmo 23:1', 'Ps 23:1-23:1'],
    ['Éxodo 20:3', 'Exod 20:3-20:3'],
    ['Rom. 8:28', 'Rom 8:28-8:28'],
    ['roma 8', 'Rom 8'],
    ['Phil 4:6', 'Phil 4:6-4:6'],
    // The examples in the store notes.
    ['Phil 4:6-7', 'Phil 4:6-4:7'],
    ['Fil 4:6-7', 'Phil 4:6-4:7'],
    ['Jude 5', 'Jude 1:5-1:5'],
    ['Jude 1:5', 'Jude 1:5-1:5'],
    ['Phil 1-4', 'Phil 1-4'],
    ['Gen 1-50', 'Gen 1'],
    ['John 20-30', 'John 20'],
    ['Romans', 'Rom 1'],
  ])('%s', (text, expected) => {
    expect(read(text)).toBe(expected);
  });

  it.each(['hope', 'love one another', 'roma', 'John 22', 'John 0:1', 'jo 5', '3:16', '', '16'])(
    'leaves "%s" to the search',
    (text) => {
      expect(parseReference(text)).toBeNull();
    },
  );

  it('keeps the first verse while the end is still being typed', () => {
    expect(read('John 3:16-')).toBeNull();
    expect(read('John 3:16-1')).toBe('John 3:16-3:16');
  });

  it('knows every book by its English name and its id', () => {
    for (const { id, name } of BOOKS) {
      expect(parseReference(`${name} 1:1`)?.bookId).toBe(id);
      expect(parseReference(`${id} 1:1`)?.bookId).toBe(id);
    }
  });
});
