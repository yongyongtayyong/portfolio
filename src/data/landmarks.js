// A famous landmark for every country, drawn as simple line art (200 × 200), plus a colour
// theme the Travel page uses when you hover a country.
//   a = deep theme colour   m = mid theme colour   w = warm white   n = outline only
//   s = the sun / moon (no outline)   g = Liberty green   k = ink fill
// Themes: bg (the page turns this colour), d (deep), m (mid).

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const sun = (x, y, r) => `<circle class="s" cx="${x}" cy="${y}" r="${r}"/>`;
const ground = (y = 170) => `<path class="n" d="M8 ${y} H192"/>`;
const waves = (y) => `<path class="n" d="M14 ${y} q9 -5 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0"/>`;

export const LANDMARKS = {
  australia: { name: "Sydney Opera House", theme: { bg: "#f3e6d3", d: "#c4643a", m: "#e9c9a3" }, svg: () => `
    ${sun(150, 52, 20)}
    <rect class="m" x="28" y="138" width="146" height="26" rx="2"/>
    <path class="w" d="M42 138 Q50 98 84 90 Q68 112 72 138 Z"/>
    <path class="w" d="M72 138 Q82 80 122 72 Q100 104 104 138 Z"/>
    <path class="w" d="M104 138 Q116 92 152 94 Q132 114 134 138 Z"/>
    <path class="w" d="M134 138 Q144 110 168 112 Q154 124 158 138 Z"/>
    <path class="n" d="M58 132 Q66 110 80 100 M90 132 Q98 100 114 84 M120 132 Q128 108 144 100"/>
    ${waves(180)}` },
  france: { name: "Eiffel Tower", theme: { bg: "#e3e9f3", d: "#2c4a8c", m: "#b9c7e3" }, svg: () => `
    ${sun(46, 50, 16)}
    <path class="a" d="M60 170 Q80 124 92 62 L95 28 L105 28 L108 62 Q120 124 140 170 L122 170 Q114 142 100 140 Q86 142 78 170 Z"/>
    <path class="w" d="M76 112 H124 V120 H76 Z"/>
    <path class="w" d="M88 64 H112 V70 H88 Z"/>
    <path class="n" d="M100 28 V12 M86 104 L114 80 M114 104 L86 80 M94 60 L106 44 M106 60 L94 44"/>
    ${ground()}` },
  "united-kingdom": { name: "Big Ben", theme: { bg: "#ece6ee", d: "#8c1f3a", m: "#d9c3cf" }, svg: () => `
    <rect class="m" x="82" y="62" width="36" height="108"/>
    <path class="a" d="M78 62 L100 22 L122 62 Z"/>
    <path class="n" d="M100 22 V8"/>
    <rect class="w" x="78" y="62" width="44" height="34"/>
    <circle class="w" cx="100" cy="79" r="13"/>
    <path class="n" d="M100 79 V70 M100 79 L107 82"/>
    <path class="n" d="M90 108 V160 M100 108 V160 M110 108 V160"/>
    ${ground()}` },
  switzerland: { name: "Matterhorn", theme: { bg: "#f3e3e3", d: "#c0262d", m: "#e7c6c4" }, svg: () => `
    ${sun(160, 46, 16)}
    <path class="m" d="M14 170 L74 92 L90 104 L112 30 L134 88 L148 80 L188 170 Z"/>
    <path class="w" d="M112 30 L102 70 L110 62 L117 74 L126 64 L134 88 L128 58 Z"/>
    <path class="w" d="M74 92 L82 104 L90 104 Z"/>
    <path class="n" d="M112 30 L120 120 M70 140 L96 112"/>
    ${ground()}` },
  germany: { name: "Brandenburg Gate", theme: { bg: "#efe8d4", d: "#2b2b2b", m: "#d8c89a" }, svg: () => `
    <rect class="m" x="30" y="162" width="140" height="8"/>
    ${range(6, (i) => `<rect class="w" x="${38 + i * 23}" y="96" width="11" height="66"/>`)}
    <rect class="m" x="32" y="78" width="136" height="18"/>
    <rect class="m" x="62" y="62" width="76" height="16"/>
    <path class="a" d="M88 62 L90 48 L104 46 L112 40 L114 48 L110 62 Z"/>
    <path class="n" d="M32 86 H168"/>
    ${ground()}` },
  austria: { name: "Wiener Riesenrad", theme: { bg: "#f3e2e2", d: "#b3262f", m: "#e6c2c2" }, svg: () => `
    <circle class="n" cx="100" cy="88" r="62"/>
    <circle class="n" cx="100" cy="88" r="52"/>
    ${range(12, (i) => { const a = (i / 12) * Math.PI * 2; return `<path class="n" d="M100 88 L${(100 + Math.cos(a) * 62).toFixed(1)} ${(88 + Math.sin(a) * 62).toFixed(1)}"/>`; })}
    ${range(12, (i) => { const a = (i / 12) * Math.PI * 2 + 0.26; return `<rect class="a" x="${(94 + Math.cos(a) * 62).toFixed(1)}" y="${(84 + Math.sin(a) * 62).toFixed(1)}" width="12" height="9" rx="2"/>`; })}
    <circle class="w" cx="100" cy="88" r="8"/>
    <path class="n" d="M100 88 L66 170 M100 88 L134 170"/>
    ${ground()}` },
  netherlands: { name: "Windmill", theme: { bg: "#fbe8d4", d: "#e06a1b", m: "#f2c99e" }, svg: () => `
    <path class="m" d="M78 170 L86 90 L114 90 L122 170 Z"/>
    <path class="a" d="M82 92 Q100 66 118 92 Z"/>
    <path class="w" d="M94 170 V150 A6 6 0 0 1 106 150 V170 Z"/>
    <g transform="rotate(18 100 82)">${range(4, (i) => `<g transform="rotate(${i * 90} 100 82)"><rect class="w" x="94" y="18" width="12" height="60"/><path class="n" d="M94 34 H106 M94 50 H106 M94 66 H106"/></g>`)}</g>
    <circle class="k" cx="100" cy="82" r="5"/>
    ${range(5, (i) => `<path class="n" d="M${30 + i * 8} 170 V160"/><circle class="a" cx="${30 + i * 8}" cy="158" r="4"/>`)}
    ${range(5, (i) => `<path class="n" d="M${136 + i * 8} 170 V160"/><circle class="a" cx="${136 + i * 8}" cy="158" r="4"/>`)}
    ${ground()}` },
  italy: { name: "Colosseum", theme: { bg: "#e7efe2", d: "#2e7d4f", m: "#e2cfa8" }, svg: () => `
    ${sun(160, 44, 14)}
    <path class="m" d="M20 166 L20 76 Q90 58 150 68 L150 84 L166 98 L180 166 Z"/>
    ${range(8, (i) => `<path class="w" d="M${28 + i * 16} 160 v-16 a6 6 0 0 1 12 0 v16 Z"/>`)}
    ${range(8, (i) => `<path class="w" d="M${28 + i * 16} 130 v-14 a6 6 0 0 1 12 0 v14 Z"/>`)}
    ${range(7, (i) => `<path class="w" d="M${28 + i * 16} 102 v-12 a6 6 0 0 1 12 0 v12 Z"/>`)}
    <path class="n" d="M20 136 H170 M20 108 H160 M20 84 H150"/>
    ${ground()}` },
  spain: { name: "Sagrada Família", theme: { bg: "#f8e8c8", d: "#c0392b", m: "#e6cfa0" }, svg: () => `
    ${sun(160, 42, 14)}
    <rect class="m" x="30" y="128" width="140" height="42"/>
    ${[[34, 70], [56, 48], [124, 48], [146, 70]].map(([x, t]) => `<path class="m" d="M${x} 130 L${x} ${t + 22} Q${x + 10} ${t} ${x + 20} ${t + 22} L${x + 20} 130 Z"/><circle class="a" cx="${x + 10}" cy="${t + 2}" r="3.5"/>`).join("")}
    <path class="w" d="M86 130 L88 40 Q100 14 112 40 L114 130 Z"/>
    <path class="n" d="M100 22 V6 M94 12 H106"/>
    ${range(5, (i) => `<circle class="k" cx="100" cy="${54 + i * 15}" r="2.5"/>`)}
    <path class="w" d="M92 170 V150 A8 8 0 0 1 108 150 V170 Z"/>
    ${ground()}` },
  portugal: { name: "Belém Tower", theme: { bg: "#e2ecf4", d: "#1f4e8c", m: "#e5d7bd" }, svg: () => `
    <rect class="m" x="48" y="120" width="104" height="44"/>
    ${range(9, (i) => `<rect class="m" x="${48 + i * 12}" y="112" width="7" height="8"/>`)}
    <rect class="w" x="74" y="54" width="52" height="66"/>
    ${range(5, (i) => `<rect class="w" x="${74 + i * 11}" y="46" width="7" height="8"/>`)}
    ${[70, 122].map((x) => `<path class="a" d="M${x} 54 Q${x + 4} 40 ${x + 8} 54 Z"/>`).join("")}
    <path class="a" d="M90 92 V80 A10 10 0 0 1 110 80 V92 Z"/>
    <path class="n" d="M74 100 H126 M88 140 V164 M112 140 V164"/>
    ${waves(176)}` },
  japan: { name: "Mount Fuji", theme: { bg: "#f8e6ea", d: "#c8323c", m: "#c9d6e6" }, svg: () => `
    <circle class="a" cx="138" cy="56" r="24"/>
    <path class="m" d="M8 170 L78 74 Q100 64 122 74 L192 170 Z"/>
    <path class="w" d="M78 74 Q100 64 122 74 L136 94 L124 88 L112 98 L100 88 L88 98 L76 88 L64 94 Z"/>
    <g><path class="a" d="M22 120 H70 L66 128 H26 Z"/><rect class="a" x="28" y="134" width="40" height="5"/><rect class="a" x="32" y="128" width="6" height="42"/><rect class="a" x="58" y="128" width="6" height="42"/></g>
    ${ground()}` },
  "south-korea": { name: "N Seoul Tower", theme: { bg: "#e9eff7", d: "#1e4e9c", m: "#b9d2b4" }, svg: () => `
    ${sun(50, 46, 14)}
    <path class="m" d="M8 170 Q100 112 192 170 Z"/>
    <rect class="w" x="95" y="60" width="10" height="84"/>
    <rect class="a" x="82" y="58" width="36" height="16" rx="7"/>
    <rect class="w" x="88" y="74" width="24" height="7" rx="3"/>
    <path class="n" d="M100 58 V16 M96 30 H104"/>
    <rect class="m" x="88" y="140" width="24" height="10"/>
    ${ground()}` },
  taiwan: { name: "Taipei 101", theme: { bg: "#e5f0eb", d: "#2f6b4f", m: "#bfdccd" }, svg: () => `
    <path class="m" d="M78 170 L82 140 L118 140 L122 170 Z"/>
    ${range(8, (i) => { const y = 140 - i * 12; return `<path class="w" d="M84 ${y} L80 ${y - 12} L120 ${y - 12} L116 ${y} Z"/>`; })}
    <rect class="m" x="90" y="36" width="20" height="8"/>
    <path class="a" d="M93 36 L97 24 H103 L107 36 Z"/>
    <path class="n" d="M100 24 V6"/>
    <path class="n" d="M28 170 V140 H50 V170 M150 170 V128 H174 V170"/>
    ${ground()}` },
  czechia: { name: "Charles Bridge", theme: { bg: "#ebe8f3", d: "#3a4f8f", m: "#d6cfbf" }, svg: () => `
    <rect class="m" x="24" y="74" width="42" height="72"/>
    <path class="a" d="M20 74 L45 28 L70 74 Z"/>
    <path class="n" d="M45 28 V16 M28 74 L24 62 M62 74 L66 62"/>
    <path class="w" d="M38 146 V118 A7 7 0 0 1 52 118 V146 Z"/>
    <path class="m" d="M66 118 H192 V128 H66 Z"/>
    ${range(4, (i) => `<path class="m" d="M${70 + i * 30} 128 H${100 + i * 30} V170 H${98 + i * 30} V160 A13 13 0 0 0 ${72 + i * 30} 160 V170 H${70 + i * 30} Z"/>`)}
    ${range(4, (i) => `<path class="n" d="M${84 + i * 30} 118 V104"/><circle class="k" cx="${84 + i * 30}" cy="102" r="3"/>`)}
    ${waves(178)}` },
  poland: { name: "Palace of Culture and Science", theme: { bg: "#f5e6e8", d: "#b8283a", m: "#e3d2b8" }, svg: () => `
    <rect class="m" x="44" y="124" width="112" height="46"/>
    <rect class="m" x="66" y="92" width="68" height="32"/>
    <rect class="w" x="80" y="66" width="40" height="26"/>
    <rect class="w" x="88" y="48" width="24" height="18"/>
    <path class="a" d="M92 48 L100 30 L108 48 Z"/>
    <path class="n" d="M100 30 V8"/>
    ${range(6, (i) => `<path class="n" d="M${56 + i * 18} 134 V160"/>`)}
    ${range(4, (i) => `<path class="n" d="M${76 + i * 16} 100 V118"/>`)}
    ${ground()}` },
  hungary: { name: "Hungarian Parliament", theme: { bg: "#ebf1e6", d: "#3d7a3a", m: "#e3d3ad" }, svg: () => `
    <rect class="w" x="18" y="112" width="164" height="50"/>
    <path class="a" d="M78 112 Q78 72 100 64 Q122 72 122 112 Z"/>
    <path class="n" d="M100 64 V32"/>
    ${[26, 50, 146, 170].map((x) => `<path class="m" d="M${x - 6} 112 L${x} 88 L${x + 6} 112 Z"/>`).join("")}
    ${range(12, (i) => `<path class="n" d="M${26 + i * 13} 124 V150"/>`)}
    ${waves(176)}` },
  turkiye: { name: "Hagia Sophia", theme: { bg: "#f6e1df", d: "#c4262e", m: "#e7cdb3" }, svg: () => `
    ${sun(160, 40, 12)}
    <rect class="m" x="46" y="116" width="108" height="54"/>
    <path class="w" d="M66 116 Q100 56 134 116 Z"/>
    <path class="m" d="M48 116 Q62 96 76 116 Z"/><path class="m" d="M124 116 Q138 96 152 116 Z"/>
    <path class="n" d="M100 60 V48"/>
    ${[28, 164].map((x) => `<rect class="w" x="${x}" y="60" width="8" height="110"/><path class="a" d="M${x} 60 L${x + 4} 36 L${x + 8} 60 Z"/><path class="n" d="M${x - 2} 92 H${x + 10}"/>`).join("")}
    ${range(5, (i) => `<path class="w" d="M${62 + i * 16} 160 V146 A5 5 0 0 1 ${72 + i * 16} 146 V160 Z"/>`)}
    ${ground()}` },
  "south-africa": { name: "Table Mountain", theme: { bg: "#f3ead6", d: "#2f6b3f", m: "#c9b48c" }, svg: () => `
    ${sun(158, 40, 15)}
    <path class="m" d="M8 170 L44 98 L156 94 L192 170 Z"/>
    <path class="w" d="M40 100 Q52 86 70 92 Q84 82 100 90 Q118 80 132 90 Q150 84 160 96 L156 102 L44 104 Z"/>
    <path class="n" d="M62 130 L80 118 M120 128 L140 116"/>
    ${range(8, (i) => `<rect class="w" x="${22 + i * 20}" y="${156 - (i % 3) * 6}" width="12" height="${14 + (i % 3) * 6}"/>`)}
    ${ground()}` },
  china: { name: "Temple of Heaven", theme: { bg: "#f7e3dc", d: "#1f4f8c", m: "#d23b32" }, svg: () => `
    <rect class="w" x="34" y="158" width="132" height="12"/>
    <rect class="w" x="46" y="148" width="108" height="10"/>
    <rect class="m" x="70" y="120" width="60" height="28"/>
    <path class="a" d="M50 122 Q100 98 150 122 Z"/>
    <rect class="m" x="78" y="96" width="44" height="18"/>
    <path class="a" d="M60 98 Q100 76 140 98 Z"/>
    <rect class="m" x="86" y="74" width="28" height="16"/>
    <path class="a" d="M70 76 Q100 52 130 76 Z"/>
    <circle class="w" cx="100" cy="52" r="5"/>
    <path class="n" d="M100 47 V38"/>
    ${ground()}` },
  "new-zealand": { name: "Mitre Peak", theme: { bg: "#e3eef0", d: "#1f5662", m: "#9fbfb1" }, svg: () => `
    ${sun(156, 40, 14)}
    <path class="m" d="M10 150 L62 96 L94 26 L110 78 L146 104 L190 150 Z"/>
    <path class="w" d="M94 26 L86 58 L94 52 L100 62 L106 54 Z"/>
    <path class="n" d="M94 26 L102 110"/>
    <path class="a" d="M8 150 H192 V176 H8 Z"/>
    <path class="n" d="M30 160 H70 M100 166 H150 M60 172 H90"/>` },
  "united-states": { name: "Statue of Liberty", theme: { bg: "#e6eaf3", d: "#b3263a", m: "#c9cfdc" }, svg: () => `
    <rect class="m" x="74" y="132" width="52" height="38"/>
    <rect class="m" x="80" y="124" width="40" height="8"/>
    <path class="g" d="M86 124 L90 82 Q100 70 110 82 L114 124 Z"/>
    <path class="g" d="M107 84 L118 46 L124 48 L114 88 Z"/>
    <path class="a" d="M118 46 Q115 34 122 26 Q130 36 124 48 Z"/>
    <circle class="g" cx="100" cy="72" r="8"/>
    <path class="n" d="M92 66 L86 58 M96 63 L94 54 M100 63 V53 M104 63 L106 54 M108 66 L114 58"/>
    <path class="g" d="M88 96 L80 100 L84 112 L92 108 Z"/>
    ${ground()}` },
  canada: { name: "CN Tower", theme: { bg: "#f6e3e3", d: "#c22b33", m: "#cdd3dc" }, svg: () => `
    <path class="w" d="M95 170 L97 74 L103 74 L105 170 Z"/>
    <ellipse class="a" cx="100" cy="74" rx="16" ry="8"/>
    <ellipse class="w" cx="100" cy="50" rx="6" ry="4"/>
    <path class="n" d="M100 66 V54 M100 46 V10"/>
    ${[[20, 40], [36, 56], [54, 34], [124, 50], [142, 32], [160, 62], [176, 40]].map(([x, h]) => `<rect class="m" x="${x}" y="${170 - h}" width="15" height="${h}"/>`).join("")}
    ${ground()}` },
  "hong-kong": { name: "Victoria Harbour", theme: { bg: "#f1e5ec", d: "#b8284a", m: "#c9d2de" }, svg: () => `
    ${[[18, 50], [34, 70], [52, 96], [72, 60], [114, 80], [134, 54], [154, 74], [172, 46]].map(([x, h]) => `<rect class="m" x="${x}" y="${136 - h}" width="16" height="${h}"/>`).join("")}
    <path class="w" d="M90 136 V30 L96 24 L102 30 V136 Z"/>
    <path class="w" d="M146 136 V58 L158 40 L170 58 V136 Z"/><path class="n" d="M146 98 L170 70 M146 70 L170 98"/>
    <path class="a" d="M8 136 H192 V176 H8 Z"/>
    <path class="k" d="M56 158 H112 L104 168 H64 Z"/>
    <path class="a" d="M70 156 L72 120 Q86 130 88 156 Z"/><path class="a" d="M90 156 L92 128 Q104 136 106 156 Z"/>
    <path class="n" d="M72 132 H82 M72 144 H86"/>` },
  cambodia: { name: "Angkor Wat", theme: { bg: "#f3e9d6", d: "#8a5a2b", m: "#d9c19a" }, svg: () => `
    ${sun(160, 40, 14)}
    <rect class="m" x="22" y="134" width="156" height="22"/>
    ${[[38, 80], [64, 70], [136, 70], [162, 80]].map(([cx, t]) => `<path class="m" d="M${cx - 10} 134 L${cx - 8} ${t + 18} Q${cx} ${t} ${cx + 8} ${t + 18} L${cx + 10} 134 Z"/>`).join("")}
    <path class="w" d="M86 134 L90 66 Q100 34 110 66 L114 134 Z"/>
    ${range(4, (i) => `<path class="n" d="M${88 + i * 0.5} ${112 - i * 14} H${112 - i * 0.5}"/>`)}
    <path class="a" d="M8 156 H192 V176 H8 Z"/>
    <path class="n" d="M30 166 H70 M110 168 H170"/>` },
  thailand: { name: "Wat Arun", theme: { bg: "#f6e9cd", d: "#c38a1e", m: "#e6d4ad" }, svg: () => `
    <rect class="w" x="52" y="152" width="96" height="18"/>
    <rect class="w" x="62" y="140" width="76" height="12"/>
    <path class="a" d="M74 140 Q80 100 90 74 Q100 34 110 74 Q120 100 126 140 Z"/>
    ${range(4, (i) => `<path class="n" d="M${80 + i * 3} ${128 - i * 16} H${120 - i * 3}"/>`)}
    <path class="n" d="M100 40 V12"/>
    ${[30, 170].map((x) => `<path class="m" d="M${x - 12} 170 Q${x - 8} 136 ${x} 110 Q${x + 8} 136 ${x + 12} 170 Z"/><path class="n" d="M${x} 110 V98"/>`).join("")}
    ${ground()}` },
  mongolia: { name: "Ger", theme: { bg: "#e3ecf5", d: "#2f5d9c", m: "#c9d9a8" }, svg: () => `
    ${sun(156, 40, 14)}
    <path class="m" d="M8 120 L48 84 L82 112 L120 76 L160 108 L192 92 V170 H8 Z"/>
    <path class="w" d="M48 132 Q100 92 152 132 Z"/>
    <rect class="w" x="48" y="132" width="104" height="38"/>
    <path class="n" d="M48 142 H152 M48 158 H152"/>
    <rect class="a" x="90" y="140" width="20" height="30"/>
    <circle class="a" cx="100" cy="112" r="5"/>
    <path class="n" d="M100 112 L60 132 M100 112 L140 132 M100 112 L80 132 M100 112 L120 132"/>
    ${ground()}` },
  india: { name: "Taj Mahal", theme: { bg: "#fbe8d4", d: "#e07b1d", m: "#f2dcc2" }, svg: () => `
    ${sun(160, 38, 12)}
    <rect class="w" x="22" y="152" width="156" height="16"/>
    <rect class="w" x="58" y="100" width="84" height="52"/>
    <path class="m" d="M86 152 V122 Q100 104 114 122 V152 Z"/>
    <path class="w" d="M74 100 Q68 62 100 46 Q132 62 126 100 Z"/>
    <path class="n" d="M100 46 V30"/><circle class="a" cx="100" cy="30" r="3"/>
    ${[64, 136].map((x) => `<path class="w" d="M${x - 8} 100 Q${x} 86 ${x + 8} 100 Z"/>`).join("")}
    ${[30, 170].map((x) => `<rect class="w" x="${x - 4}" y="78" width="8" height="74"/><path class="w" d="M${x - 7} 78 Q${x} 64 ${x + 7} 78 Z"/>`).join("")}
    <path class="a" d="M8 168 H192 V178 H8 Z"/>` },
  nepal: { name: "Boudhanath", theme: { bg: "#eee3f0", d: "#7a3b8c", m: "#e5c85a" }, svg: () => `
    <path class="n" d="M8 40 L100 70 L192 40"/>
    ${range(9, (i) => { const x = 18 + i * 20, y = 43 + (i < 5 ? i : 8 - i) * 6.6; const c = ["#c8323c", "#2f5d9c", "#e5c85a", "#2e7d4f", "#f2efe8"][i % 5]; return `<path d="M${x} ${y} L${x + 7} ${y + 12} L${x + 12} ${y + 2} Z" style="fill:${c}"/>`; })}
    <rect class="w" x="26" y="150" width="148" height="20"/>
    <path class="w" d="M40 150 Q100 84 160 150 Z"/>
    <rect class="w" x="84" y="94" width="32" height="20"/>
    <path class="n" d="M90 104 q4 -4 8 0 M102 104 q4 -4 8 0"/><circle class="k" cx="94" cy="105" r="1.6"/><circle class="k" cx="106" cy="105" r="1.6"/>
    <path class="m" d="M88 94 L100 58 L112 94 Z"/>
    <path class="n" d="M91 86 H109 M94 76 H106 M97 66 H103"/>
    ${ground()}` },
  kyrgyzstan: { name: "Burana Tower", theme: { bg: "#f5e6d6", d: "#c94a2b", m: "#d8b98e" }, svg: () => `
    <path class="w" d="M8 120 L44 70 L64 92 L92 54 L128 96 L152 72 L192 120 V170 H8 Z"/>
    <path class="m" d="M8 140 Q100 118 192 140 V170 H8 Z"/>
    <path class="a" d="M86 170 L90 84 L110 84 L114 170 Z"/>
    ${range(6, (i) => `<path class="n" d="M${88 + i * 0.6} ${96 + i * 12} H${112 - i * 0.6}"/>`)}
    <path class="w" d="M95 170 V156 A5 5 0 0 1 105 156 V170 Z"/>
    ${ground()}` },
  "united-arab-emirates": { name: "Burj Khalifa", theme: { bg: "#f6ead6", d: "#b88a4a", m: "#e7d1a6" }, svg: () => `
    ${sun(46, 50, 18)}
    <path class="w" d="M78 160 L82 138 L88 138 L90 108 L95 108 L96 78 L98 78 L99 42 L100 10 L101 42 L102 78 L104 78 L105 108 L110 108 L112 138 L118 138 L122 160 Z"/>
    <path class="n" d="M100 42 V160 M90 138 H110 M96 108 H104"/>
    <path class="m" d="M8 170 Q50 150 100 160 Q150 150 192 170 Z"/>
    ${ground()}` },
  iceland: { name: "Hallgrímskirkja", theme: { bg: "#e1ecef", d: "#2a6f7a", m: "#c9d6d9" }, svg: () => `
    <path class="n" d="M12 50 Q60 20 100 46 T190 36" style="stroke:var(--d);stroke-width:5;opacity:.6"/>
    <path class="n" d="M12 64 Q60 36 100 60 T190 52" style="stroke:var(--d);stroke-width:3;opacity:.35"/>
    ${range(5, (i) => `<rect class="w" x="${40 + i * 7}" y="${150 - i * 14}" width="7" height="${20 + i * 14}"/>`)}
    ${range(5, (i) => `<rect class="w" x="${153 - i * 7}" y="${150 - i * 14}" width="7" height="${20 + i * 14}"/>`)}
    <path class="w" d="M86 170 V80 L92 80 L92 60 L100 34 L108 60 L108 80 L114 80 V170 Z"/>
    <path class="n" d="M100 34 V20 M96 26 H104 M100 80 V170"/>
    ${ground()}` },
};

// country name → slug the Travel page uses
export const slugOf = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const landmarkSVG = (slug, cls = "lm") => {
  const L = LANDMARKS[slug];
  return L ? `<svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="${L.name}">${L.svg()}</svg>` : "";
};
