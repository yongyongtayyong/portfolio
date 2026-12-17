// My favourite shows and films, in order. The TV in my room opens these.
// Poster art is drawn here (200 × 300), not real posters.
//   why   optional line in my own words, shown under the summary when filled in
//   a, b  the poster's background colours (top → bottom)
//   ink   "light" or "dark" title text on the poster

const lines = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const rnd = (i, k) => (Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
const r01 = (i, k) => Math.abs(rnd(i, k));
const star = (x, y, s, c = "#fff") => `<path d="M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y} L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28} L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z" fill="${c}"/>`;
const O = `stroke="#1d1c1a" stroke-width="2.5" stroke-linejoin="round"`;

export const SHOWS = [
  {
    slug: "daredevil", title: "Daredevil", kind: "Series", years: "2015–2018", length: "3 seasons", genre: "Crime · Superhero",
    log: "A blind lawyer in Hell's Kitchen spends his nights fighting the crime his day job can't touch.",
    why: "", a: "#6e1111", b: "#140303", ink: "light", type: "t-caps",
    art: () => `
      <circle cx="138" cy="92" r="58" fill="none" stroke="#d8432f" stroke-opacity=".22" stroke-width="12"/>
      <circle cx="138" cy="92" r="40" fill="#d8432f"/>
      <g fill="#150404"><path d="M38 154 h38 v-36 l-19 -13 l-19 13 z"/><rect x="35" y="152" width="44" height="5"/></g>
      <path d="M42 157 l-5 25 M72 157 l5 25 M57 157 v25" stroke="#150404" stroke-width="3"/>
      <path fill="#150404" d="M0 300 V196 H22 V184 H34 V182 H84 V162 H98 V142 H116 V170 H132 V150 H152 V176 H164 V128 H176 V118 H186 V166 H200 V300 Z"/>
      <g fill="#e6a13c">${[[8, 206], [14, 226], [44, 196], [60, 214], [70, 236], [102, 158], [104, 190], [120, 182], [140, 164], [146, 198], [170, 140], [176, 176], [190, 184]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="7"/>`).join("")}</g>
      <g stroke="#fff" stroke-opacity=".17" stroke-width="1.2">${lines(46, (i) => { const x = r01(i, 1) * 220, y = r01(i, 2) * 300; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l-7 20"/>`; })}</g>`,
  },
  {
    slug: "eeaao", title: "Everything Everywhere All at Once", kind: "Film", years: "2022", length: "2h 19m", genre: "Sci-fi · Comedy",
    log: "A laundromat owner buried in a tax audit discovers she can tap into the lives of her other selves across the multiverse.",
    why: "", a: "#2a1356", b: "#0d0720", ink: "light", type: "t-serif",
    art: () => `
      ${[["#ff5e7e", 84], ["#ffb84d", 69], ["#ffe36e", 55], ["#57d39b", 42], ["#4cb6ff", 30], ["#b583ff", 18]].map(([c, r], i) => `<circle cx="${96 + i * 3}" cy="${126 - i * 4}" r="${r}" fill="none" stroke="${c}" stroke-width="7"/>`).join("")}
      ${[["#ff5e7e", 30], ["#ffe36e", 20], ["#4cb6ff", 10]].map(([c, r]) => `<circle cx="34" cy="236" r="${r}" fill="none" stroke="${c}" stroke-width="4" opacity=".75"/>`).join("")}
      ${[["#b583ff", 26], ["#57d39b", 16], ["#ffb84d", 7]].map(([c, r]) => `<circle cx="170" cy="238" r="${r}" fill="none" stroke="${c}" stroke-width="4" opacity=".75"/>`).join("")}
      ${star(30, 46, 7)}${star(176, 30, 5)}${star(168, 186, 6)}${star(18, 160, 4)}${star(112, 262, 5)}${star(70, 210, 3)}`,
  },
  {
    slug: "modern-family", title: "Modern Family", kind: "Series", years: "2009–2020", length: "11 seasons", genre: "Comedy",
    log: "Three related households in suburban Los Angeles, filmed mockumentary-style.",
    why: "", a: "#9fd8f2", b: "#fff0c2", ink: "dark", type: "t-low",
    art: () => `
      <circle cx="154" cy="58" r="24" fill="#ffcf3f"/>
      <g fill="#fff"><circle cx="40" cy="62" r="11"/><circle cx="54" cy="56" r="14"/><circle cx="68" cy="63" r="10"/></g>
      <path d="M0 224 Q60 190 120 208 T200 200 V300 H0Z" fill="#7fbf6b"/>
      <rect x="20" y="160" width="58" height="62" fill="#f6f1e6" ${O}/><path d="M13 163 L49 132 L85 163Z" fill="#c4523f" ${O}/>
      <rect x="29" y="172" width="14" height="14" fill="#9fd8f2" ${O}/><rect x="55" y="172" width="14" height="14" fill="#9fd8f2" ${O}/><rect x="42" y="198" width="14" height="24" fill="#8a5a3b" ${O}/>
      <rect x="94" y="176" width="50" height="40" fill="#e8b07a" ${O}/><rect x="90" y="170" width="58" height="8" fill="#5b5b5b" ${O}/>
      <rect x="100" y="184" width="26" height="16" fill="#9fd8f2" ${O}/><rect x="130" y="196" width="10" height="20" fill="#2f5d46" ${O}/>
      <rect x="150" y="184" width="34" height="28" fill="#ef8c78" ${O}/><path d="M145 186 L167 166 L189 186Z" fill="#f6f1e6" ${O}/><rect x="162" y="196" width="10" height="16" fill="#8a5a3b" ${O}/>
      <path d="M0 250 Q70 232 200 244 V300 H0Z" fill="#5fa257"/>`,
  },
  {
    slug: "boston-legal", title: "Boston Legal", kind: "Series", years: "2004–2008", length: "5 seasons", genre: "Legal drama · Comedy",
    log: "The lawyers of a Boston firm take on cases nobody else would, and end most nights with a drink on the balcony.",
    why: "", a: "#0f1d36", b: "#d0813f", ink: "light", type: "t-spaced",
    art: () => `
      <circle cx="150" cy="56" r="12" fill="#f6e7c1"/>
      ${star(40, 40, 3)}${star(92, 70, 2.5)}${star(178, 96, 2.5)}
      <path fill="#0a1324" d="M0 230 V176 H16 V160 H30 V170 H46 V120 L54 108 L62 120 V172 H78 V150 H94 V96 H100 V82 H106 V96 H112 V160 H126 V138 H144 V168 H160 V152 H176 V172 H200 V230 Z"/>
      <g fill="#f2c56b">${[[20, 176], [50, 130], [52, 150], [98, 110], [104, 130], [100, 150], [132, 148], [150, 176], [166, 162], [184, 184]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="6"/>`).join("")}</g>
      <rect x="0" y="230" width="200" height="7" fill="#efe2c8"/>
      <g fill="#efe2c8">${lines(15, (i) => `<rect x="${4 + i * 14}" y="237" width="5" height="63"/>`)}</g>
      <path d="M66 214 h16 l-2 16 h-12 z" fill="#e7a24a" fill-opacity=".85" stroke="#fff6e4" stroke-width="1.6"/>
      <path d="M98 214 h16 l-2 16 h-12 z" fill="#e7a24a" fill-opacity=".85" stroke="#fff6e4" stroke-width="1.6"/>`,
  },
  {
    slug: "the-good-place", title: "The Good Place", kind: "Series", years: "2016–2020", length: "4 seasons", genre: "Comedy · Afterlife",
    log: "A woman wakes up in a perfect afterlife she's fairly sure she doesn't deserve to be in.",
    why: "", a: "#a6dff0", b: "#f7f0cc", ink: "dark", type: "t-round",
    art: () => `
      <g stroke="#ffe27a" stroke-width="4" stroke-linecap="round">${lines(10, (i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${(100 + Math.cos(a) * 34).toFixed(1)} ${(78 + Math.sin(a) * 34).toFixed(1)} L${(100 + Math.cos(a) * 46).toFixed(1)} ${(78 + Math.sin(a) * 46).toFixed(1)}"/>`; })}</g>
      <circle cx="100" cy="78" r="24" fill="#ffe27a"/>
      ${[[34, 126, 1], [160, 112, 0.85], [62, 46, 0.7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" stroke="#1d1c1a" stroke-width="2"><path d="M-30 8 a12 12 0 0 1 8 -20 a16 16 0 0 1 30 -4 a12 12 0 0 1 20 10 a10 10 0 0 1 2 14 z"/></g>`).join("")}
      <path d="M0 226 Q80 192 200 214 V300 H0Z" fill="#8fd19e"/>
      <polygon points="118,154 118,226 170,250 200,250 200,226" fill="#fff7c8" opacity=".7"/>
      <rect x="82" y="152" width="38" height="74" fill="#fffdf6" ${O}/>
      <path d="M120 154 L136 160 V232 L120 226 Z" fill="#f0d9a8" ${O}/>
      <circle cx="131" cy="196" r="2.2" fill="#1d1c1a"/>
      <path d="M0 252 Q90 232 200 248 V300 H0Z" fill="#6cbf86"/>`,
  },
  {
    slug: "infinity-war", title: "Avengers: Infinity War", kind: "Film", years: "2018", length: "2h 29m", genre: "Action · Superhero",
    log: "The Avengers and their allies try to stop Thanos from collecting all six Infinity Stones.",
    why: "", a: "#4a1d63", b: "#0e0820", ink: "light", type: "t-wide",
    art: () => `
      ${lines(40, (i) => `<circle cx="${(r01(i, 3) * 200).toFixed(1)}" cy="${(r01(i, 4) * 300).toFixed(1)}" r="${(0.5 + r01(i, 5) * 1.3).toFixed(2)}" fill="#fff" opacity="${(0.4 + r01(i, 6) * 0.6).toFixed(2)}"/>`)}
      <circle cx="116" cy="150" r="84" fill="#f3a54a" opacity=".12"/>
      <circle cx="116" cy="150" r="56" fill="#d8913d"/>
      <path d="M62 136 Q116 124 170 140 M60 156 Q116 146 172 160 M66 176 Q116 168 166 180" stroke="#a9622a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="116" cy="150" rx="88" ry="20" fill="none" stroke="#f3d27a" stroke-width="4" transform="rotate(-18 116 150)"/>
      <circle cx="46" cy="86" r="13" fill="#8c6bb8"/>
      <path d="M14 256 L72 214" stroke="#ffd27a" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><circle cx="72" cy="214" r="4" fill="#fff3c4"/>`,
  },
  {
    slug: "the-odyssey", title: "The Odyssey", kind: "Film", years: "2026", length: "", genre: "Epic · Adventure",
    log: "Christopher Nolan's take on Homer: Odysseus's long voyage home after the Trojan War.",
    why: "", a: "#163b5c", b: "#f0b46a", ink: "light", type: "t-spaced",
    art: () => `
      <circle cx="100" cy="176" r="54" fill="#f9d98a"/>
      <path d="M26 74 q6 -6 12 0 q6 -6 12 0 M140 56 q5 -5 10 0 q5 -5 10 0 M110 92 q4 -4 8 0 q4 -4 8 0" stroke="#1a1410" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M100 196 V112" stroke="#1a1410" stroke-width="3"/>
      <path d="M76 120 H124 Q128 150 122 182 H78 Q72 150 76 120 Z" fill="#c9663a"/>
      <path d="M77 138 H123 M76 158 H124" stroke="#f2e3c4" stroke-width="4"/>
      <path d="M58 194 Q100 214 146 194 L138 208 Q100 224 66 208 Z" fill="#1a1410"/>
      <path d="M70 208 l-8 14 M84 212 l-6 15 M98 214 l-4 15 M112 213 l-2 15 M126 210 l0 15" stroke="#1a1410" stroke-width="2"/>
      <path d="M0 214 Q20 206 40 214 T80 214 T120 214 T160 214 T200 214 V300 H0Z" fill="#0e2c45"/>
      <path d="M0 238 Q25 230 50 238 T100 238 T150 238 T200 238 V300 H0Z" fill="#164466"/>
      <path d="M14 254 q10 -6 20 0 M86 262 q10 -6 20 0 M150 252 q10 -6 20 0" stroke="#7fb3cf" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M0 290 h10 v-12 h12 v8 h-6 v-4 M24 290 h10 v-12 h12 v8 h-6 v-4 M48 290 h10 v-12 h12 v8 h-6 v-4 M72 290 h10 v-12 h12 v8 h-6 v-4 M96 290 h10 v-12 h12 v8 h-6 v-4 M120 290 h10 v-12 h12 v8 h-6 v-4 M144 290 h10 v-12 h12 v8 h-6 v-4 M168 290 h10 v-12 h12 v8 h-6 v-4 M192 290 h10" stroke="#e9b66d" stroke-width="2" fill="none"/>`,
  },
];

export const posterSVG = (s, cls = "pst") =>
  `<svg class="${cls}" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s.art()}</svg>`;
export const metaLine = (s) => [s.years, s.kind, s.length, s.genre].filter(Boolean).join(" · ");
