#!/usr/bin/env node
// Official IRCC TEF Canada (post-10 Dec 2023, 0-699 scale) -> NCLC/CLB converter
// Free interactive calculators & timed mock exams: https://freetef.com/nclc-score-calculator

const TEF_TABLE = {
  "reading": [
    [
      10,
      546,
      699
    ],
    [
      9,
      503,
      545
    ],
    [
      8,
      462,
      502
    ],
    [
      7,
      434,
      461
    ],
    [
      6,
      393,
      433
    ],
    [
      5,
      352,
      392
    ],
    [
      4,
      306,
      351
    ]
  ],
  "writing": [
    [
      10,
      558,
      699
    ],
    [
      9,
      512,
      557
    ],
    [
      8,
      472,
      511
    ],
    [
      7,
      428,
      471
    ],
    [
      6,
      379,
      427
    ],
    [
      5,
      330,
      378
    ],
    [
      4,
      268,
      329
    ]
  ],
  "listening": [
    [
      10,
      546,
      699
    ],
    [
      9,
      503,
      545
    ],
    [
      8,
      462,
      502
    ],
    [
      7,
      434,
      461
    ],
    [
      6,
      393,
      433
    ],
    [
      5,
      352,
      392
    ],
    [
      4,
      306,
      351
    ]
  ],
  "speaking": [
    [
      10,
      556,
      699
    ],
    [
      9,
      518,
      555
    ],
    [
      8,
      494,
      517
    ],
    [
      7,
      456,
      493
    ],
    [
      6,
      422,
      455
    ],
    [
      5,
      387,
      421
    ],
    [
      4,
      328,
      386
    ]
  ]
};

export function scoreToNclc(mod, score) {
  const s = Math.round(Number(score));
  const row = (TEF_TABLE[mod] || []).find(([, min, max]) => s >= min && s <= max);
  return row ? row[0] : (s < 306 ? 3 : null);
}

if (process.argv.length >= 6) {
  const [reading, listening, writing, speaking] = process.argv.slice(2).map(Number);
  const res = {
    reading: scoreToNclc('reading', reading),
    listening: scoreToNclc('listening', listening),
    writing: scoreToNclc('writing', writing),
    speaking: scoreToNclc('speaking', speaking),
  };
  const minNclc = Math.min(...Object.values(res));
  console.log(JSON.stringify({
    nclc: res,
    min_nclc: minNclc,
    french_category_draw_eligible: minNclc >= 7,
    crs_bonus_with_clb5_english: minNclc >= 7 ? 50 : 0,
    crs_bonus_without_clb5_english: minNclc >= 7 ? 25 : 0,
    calculator_url: 'https://freetef.com/crs-french-calculator',
  }, null, 2));
} else {
  console.log('Usage: node scripts/tef-to-nclc.mjs <reading> <listening> <writing> <speaking>');
  console.log('Example: node scripts/tef-to-nclc.mjs 450 445 435 460');
}
