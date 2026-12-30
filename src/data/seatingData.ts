export interface GuestSeat {
  id: string;
  name: string;
  table: string;
  seat: number;
  isVip: boolean;
  tableOrder: number;
}

export interface TableGroup {
  name: string;
  isVip: boolean;
  order: number;
  capacityNote?: string;
  seats: GuestSeat[];
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
}

export interface SearchMatch {
  guest: GuestSeat;
  score: number;
  matchRanges: Array<[number, number]>;
}

const RAW_TABLES: Array<{
  table: string;
  isVip: boolean;
  order: number;
  capacityNote?: string;
  guests: Array<{ seat: number; name: string }>;
}> = [
  {
    table: 'VIP Table 1',
    isVip: true,
    order: 1,
    guests: [
      { seat: 1, name: 'Fr. Augustine Baas' },
      { seat: 2, name: 'Melinda Maraan' },
      { seat: 3, name: 'Mike Maraan' },
      { seat: 4, name: 'Norma Alegre' },
      { seat: 5, name: 'Maila Reyes' },
      { seat: 6, name: 'Joji Jerome Kawakami' },
      { seat: 7, name: 'Marjorie Reyes' },
      { seat: 8, name: 'Paul Enrick Foronda' },
      { seat: 9, name: 'Cyndy Canillas' },
      { seat: 10, name: 'Rosario Arabaca' },
    ],
  },
  {
    table: 'VIP Table 2',
    isVip: true,
    order: 2,
    guests: [
      { seat: 1, name: 'Mary Grace G. Ramirez' },
      { seat: 2, name: 'Emerson U. Ramirez' },
      { seat: 3, name: 'Emiliana Bagaub' },
      { seat: 4, name: 'Igmedio Bagaub' },
      { seat: 5, name: 'Cecille Robles & Anya Isabela V. Robles' },
      { seat: 6, name: 'Maria Diana Vilela' },
      { seat: 7, name: 'Russel Robles' },
      { seat: 8, name: 'Vilma O. Bucol' },
      { seat: 9, name: 'Ruben T. Bucol Jr.' },
      { seat: 10, name: 'Rogelio Romil Amante' },
    ],
  },
  {
    table: 'Table 1',
    isVip: false,
    order: 3,
    guests: [
      { seat: 1, name: 'Carl Justine Reyes' },
      { seat: 2, name: 'Clarence James Reyes' },
      { seat: 3, name: 'Jana Monica' },
      { seat: 4, name: 'Anastasia Margaux Reyes & Athena Eloise Reyes' },
      { seat: 5, name: 'Mel Roxas Mendoza' },
      { seat: 6, name: 'Marinela Velasquez' },
      { seat: 7, name: 'Maddie Velasquez' },
      { seat: 8, name: 'Mylene Reyes' },
      { seat: 9, name: 'Rhiley Canillas' },
      { seat: 10, name: 'Romeo Baas' },
    ],
  },
  {
    table: 'Table 2',
    isVip: false,
    order: 4,
    guests: [
      { seat: 1, name: 'Edward Bagaub' },
      { seat: 2, name: 'Ma. Margarita Natividad' },
      { seat: 3, name: 'Empress Margareth Bagaub' },
      { seat: 4, name: 'Mia Anne Bagaub' },
      { seat: 5, name: 'Josef Raymond Bagaub' },
      { seat: 6, name: 'Ellyze Margaux Bagaub' },
      { seat: 7, name: 'Clarence Jacob Abraham' },
      { seat: 8, name: 'Raico James Abraham' },
      { seat: 9, name: 'Ryan Abraham' },
      { seat: 10, name: 'Carol Abraham' },
    ],
  },
  {
    table: 'Table 3',
    isVip: false,
    order: 5,
    guests: [
      { seat: 1, name: 'Camille M. Pandes' },
      { seat: 2, name: 'Julius Madrid' },
      { seat: 3, name: 'Janine T. Dadea' },
      { seat: 4, name: 'Sandra M. Cruz & Samara Drei M. Cruz' },
      { seat: 5, name: 'Darell E. Cruz' },
      { seat: 6, name: 'Ian Ardee D. Bitancor' },
      { seat: 7, name: 'Dominic Cisneros' },
      { seat: 8, name: 'John Prince S. Herasta' },
      { seat: 9, name: 'Michael Ryan E. De Chavez' },
      { seat: 10, name: 'Dave Pascual' },
    ],
  },
  {
    table: 'Table 4',
    isVip: false,
    order: 6,
    guests: [
      { seat: 1, name: 'Arc Gabrielle R. Reyes' },
      { seat: 2, name: 'Elaisa Mariez A. Cinco' },
      { seat: 3, name: 'Manel R. Velasquez' },
      { seat: 4, name: 'Pamela Mae M. Garcia' },
      { seat: 5, name: 'Romar Bondilles' },
      { seat: 6, name: 'Nathania Grace P. Laforteza' },
      { seat: 7, name: 'Willem Tolentino' },
      { seat: 8, name: 'Michael Roy Santiago' },
      { seat: 9, name: 'Chris Benzon Santos' },
      { seat: 10, name: 'Jasmine Tubio' },
    ],
  },
  {
    table: 'Table 5',
    isVip: false,
    order: 7,
    guests: [
      { seat: 1, name: 'Jose Marie G. Diamante' },
      { seat: 2, name: 'Ana Liza Reyes' },
      { seat: 3, name: 'Juliet Grimaldo' },
      { seat: 4, name: 'Pablo Grimaldo' },
      { seat: 5, name: 'Cora Baas' },
      { seat: 6, name: 'Junior Baas' },
      { seat: 7, name: 'Gloria Grimaldo' },
      { seat: 8, name: 'Anselmo Grimaldo' },
      { seat: 9, name: 'Jesusan Caasi' },
      { seat: 10, name: 'Bennett Lepardo' },
    ],
  },
  {
    table: 'Table 6',
    isVip: false,
    order: 8,
    guests: [
      { seat: 1, name: 'Angelique Leila Reyes' },
      { seat: 2, name: 'Koji Miguel Kawakami' },
      { seat: 3, name: 'Ashley Velasquez' },
      { seat: 4, name: 'Codi Foronda' },
      { seat: 5, name: 'Clark Borgonia' },
      { seat: 6, name: 'Clarisse Borgonia' },
      { seat: 7, name: 'Raimielle Dugos' },
      { seat: 8, name: 'Vince Dugos' },
      { seat: 9, name: 'Caela Louise Borgonia' },
      { seat: 10, name: 'Carl Borgonia' },
    ],
  },
  {
    table: 'Table 7',
    isVip: false,
    order: 9,
    guests: [
      { seat: 1, name: 'Sarah Grace Sinahan' },
      { seat: 2, name: 'Noli Sinahan' },
      { seat: 3, name: 'Nieldwin Sinahan' },
      { seat: 4, name: 'Ma. Lourdes Sinahan' },
      { seat: 5, name: 'Arnold Lapinig' },
      { seat: 6, name: 'Roderick Lapinig' },
      { seat: 7, name: 'Boy “Mr. Kim” Gutang' },
      { seat: 8, name: 'Elena Gutang' },
      { seat: 9, name: 'Rodelyn Lapinig' },
      { seat: 10, name: 'Nancy Francisco' },
    ],
  },
  {
    table: 'Table 8',
    isVip: false,
    order: 10,
    guests: [
      { seat: 1, name: 'Hazel Abalona' },
      { seat: 2, name: 'Hyacinth Dadap' },
      { seat: 3, name: 'Cathy Almenar' },
      { seat: 4, name: 'Bam Reyes' },
      { seat: 5, name: 'Irene Hildawa' },
      { seat: 6, name: 'Ronaldo Reyes' },
      { seat: 7, name: 'Maverick Velasquez' },
      { seat: 8, name: 'Kei Anne Velasquez' },
      { seat: 9, name: 'Marco Velasquez' },
      { seat: 10, name: 'Keily Mavic Velasquez' },
    ],
  },
  {
    table: 'Table 9',
    isVip: false,
    order: 11,
    guests: [
      { seat: 1, name: 'Anne Mary Fabregas' },
      { seat: 2, name: 'Silver Esocta' },
      { seat: 3, name: 'Vince Cabingue' },
      { seat: 4, name: 'Jemimah Algar' },
      { seat: 5, name: 'Vince Caseres' },
      { seat: 6, name: 'Rodney Santiago' },
      { seat: 7, name: 'Christian Sernicola' },
      { seat: 8, name: 'Jeremias Torno' },
      { seat: 9, name: 'Jori Bonifacio' },
      { seat: 10, name: 'Jimlan Abdulaziz' },
      { seat: 11, name: 'Harold Tamayo' },
    ],
  },
  {
    table: 'Table 10',
    isVip: false,
    order: 12,
    guests: [
      { seat: 1, name: 'Ian Tapawan' },
      { seat: 2, name: 'Cedrick Juanilo' },
      { seat: 3, name: 'Aerro Teope' },
      { seat: 4, name: 'Jasper Garcia' },
      { seat: 5, name: 'Joel Wanagen' },
      { seat: 6, name: 'Noee Oriarte' },
      { seat: 7, name: 'Leanne Bernardino' },
      { seat: 8, name: 'Nestor Orsabia' },
      { seat: 9, name: 'Roger Orsabia' },
      { seat: 10, name: 'Marilou Orsabia' },
    ],
  },
  {
    table: 'Table 11',
    isVip: false,
    order: 13,
    guests: [
      { seat: 1, name: 'Peach Lee' },
      { seat: 2, name: 'Mica Manalo' },
      { seat: 3, name: 'Rishma Gonzaga' },
      { seat: 4, name: 'Yeng Estrella' },
      { seat: 5, name: 'Hennesy Ferreras' },
      { seat: 6, name: 'Jhong Canonce' },
      { seat: 7, name: 'Drea Tejada' },
      { seat: 8, name: 'Eya Labrador' },
      { seat: 9, name: 'Gaea Llamzon' },
    ],
  },
];

export const TABLES: TableGroup[] = RAW_TABLES.map((t) => ({
  name: t.table,
  isVip: t.isVip,
  order: t.order,
  capacityNote: t.capacityNote,
  seats: t.guests.map((g) => ({
    id: `${t.table.toLowerCase().replace(/\s+/g, '-')}-seat-${g.seat}`,
    name: g.name,
    table: t.table,
    seat: g.seat,
    isVip: t.isVip,
    tableOrder: t.order,
  })),
}));

export const ALL_GUESTS: GuestSeat[] = TABLES.flatMap((t) => t.seats);

export const EVENT_TIMELINE: TimelineEvent[] = [
  {
    time: '4:30 PM',
    title: 'Cocktail Hour',
    description: 'Enjoy drinks and light snacks while catching up with family and friends.',
    imageSrc: '/src/assets/images/timeline_cocktail_hour_1798592726385.jpg',
    imageAlt: 'Crystal cocktail glass garnished with an olive sprig on dark burgundy velvet',
  },
  {
    time: '5:30 PM',
    title: 'Open Doors',
    description: 'Doors open for the reception hall. Please find your table.',
    imageSrc: '/assets/aistudio/image_6434710c.png',
    imageAlt: 'Stone garden archway with red wooden double doors at the wedding venue entrance',
    imageClassName: 'object-cover object-center brightness-[0.94] contrast-[1.03] saturate-[0.88]',
  },
  {
    time: '6:00 PM',
    title: 'Program Proper',
    description: 'The reception begins with welcomes, toasts, and special moments.',
    imageSrc: '/src/assets/images/schedule_program_proper_1798593275817.jpg',
    imageAlt: 'Vintage brass microphone framed with olive branches, burgundy roses, and warm fairy lights',
  },
  {
    time: '6:30 PM',
    title: 'Dinner',
    description: 'Sit back, relax, and enjoy dinner together.',
    imageSrc: '/src/assets/images/timeline_program_dinner_1798592725993.jpg',
    imageAlt: 'Candlelit wedding table setting with olive napkin, burgundy rose, and champagne ribbon',
  },
  {
    time: '9:20 PM',
    title: 'After Party',
    description: 'Join us on the dance floor for music, drinks, and fun.',
    imageSrc: '/src/assets/images/timeline_after_party_1798592726264.jpg',
    imageAlt: 'Warm sparkling disco ball above two glasses of red wine',
  },
];

export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[“”"'’`]/g, '')
    .replace(/[^a-z0-9 &]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findNormalizedRanges(original: string, normalizedQuery: string): Array<[number, number]> {
  if (!normalizedQuery) return [];
  const lower = original.toLocaleLowerCase();
  const ranges: Array<[number, number]> = [];
  const foldedChars: string[] = [];
  const origIndices: number[] = [];

  for (let i = 0; i < lower.length; i++) {
    const ch = lower[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (const c of ch) {
      if (/[a-z0-9 ]/.test(c)) {
        foldedChars.push(c);
        origIndices.push(i);
      } else {
        foldedChars.push(' ');
        origIndices.push(i);
      }
    }
  }

  const haystack = foldedChars.join('');
  let searchFrom = 0;

  while (searchFrom <= haystack.length - normalizedQuery.length) {
    const idx = haystack.indexOf(normalizedQuery, searchFrom);
    if (idx === -1) break;
    const start = origIndices[idx];
    const end = origIndices[idx + normalizedQuery.length - 1] + 1;
    ranges.push([start, end]);
    searchFrom = idx + normalizedQuery.length;
  }

  return ranges;
}

/**
 * Finds best matches for partial or full guest queries (e.g. "ba" matches
 * Baas, Bagaub, Abalona, Bam, etc.) and ranks prefix / word-start matches first.
 */
export function searchGuests(rawQuery: string, limit?: number): SearchMatch[] {
  const q = normalizeText(rawQuery);
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);
  const matches: SearchMatch[] = [];

  for (const guest of ALL_GUESTS) {
    const normalizedFull = normalizeText(guest.name);
    const segments = normalizedFull.split('&').map((s) => s.trim());

    let bestScore = -1;

    // Exact match on full row or one person in a shared seat
    if (normalizedFull === q || segments.some((seg) => seg === q)) {
      bestScore = 100;
    } else if (segments.some((seg) => seg.startsWith(q))) {
      bestScore = 88;
    } else if (
      normalizedFull
        .split(/[\s&]+/)
        .some((word) => word.startsWith(q))
    ) {
      bestScore = 76;
    } else if (normalizedFull.includes(q)) {
      bestScore = 58;
    } else if (
      tokens.length > 1 &&
      tokens.every((tok) => normalizedFull.includes(tok))
    ) {
      bestScore = 50;
    }

    if (bestScore > 0) {
      let ranges = findNormalizedRanges(guest.name, q);
      if (ranges.length === 0 && tokens.length > 1) {
        for (const tok of tokens) {
          ranges = ranges.concat(findNormalizedRanges(guest.name, tok));
        }
        ranges.sort((a, b) => a[0] - b[0]);
      }
      matches.push({ guest, score: bestScore, matchRanges: ranges });
    }
  }

  matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // Prefer shorter index where substring appears
    const aIdx = a.matchRanges[0]?.[0] ?? 999;
    const bIdx = b.matchRanges[0]?.[0] ?? 999;
    if (aIdx !== bIdx) return aIdx - bIdx;
    return a.guest.name.localeCompare(b.guest.name);
  });

  return typeof limit === 'number' ? matches.slice(0, limit) : matches;
}

export function getTableCompanions(guest: GuestSeat): GuestSeat[] {
  return ALL_GUESTS.filter(
    (item) => item.table === guest.table && item.id !== guest.id
  ).sort((a, b) => a.seat - b.seat);
}
