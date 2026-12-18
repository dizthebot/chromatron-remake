// Three 1440 × 2400 posters of the web page's first ten weeks, for social posts, in the English
// cover's look (stills.mjs): beam lettering and charts drawn as light, and the cover's SCAN TO PLAY
// footer with its QR code. `just insights` renders them through stage.html into dist/insights/.
//
// The numbers are a snapshot of the page's own Google Analytics 4 data (content group chromatron),
// exported on Dec 17, 2026: GA4 users are "visitors", and visitors who sent a level_end are
// "players". Change DATA to make a newer set.

import { CHANNEL_RGB, drawBackground, drawCaption, drawMotes, lightFor, rgba } from "./draw.mjs";
import { drawBeamPath, drawLettering, drawZhLine, layoutLine } from "./lettering.mjs";
import { PAGE_URL, drawGlow, scanFooterCrisp, scanFooterLight } from "./stills.mjs";

const DATA = {
  period: "Oct 10 – Dec 17, 2026",
  visitors: 118,
  players: 90,
  levelsSolved: 1047,
  // Visitors per day from Oct 10, 2026 (the property's time zone, America/Detroit).
  firstDay: Date.UTC(2026, 9, 10),
  daily: [
    2, 2, 1, 2, 2, 5, 0, 1, 4, 1, 11, 3, 3, 2, 1, 6, 5, 2, 3, 0, 5, 3, 3, 0, 1, 0, 0, 2, 2, 1, 2, 3, 3, 2, 3, 7, 6, 2, 4, 0, 1, 5, 5, 2, 1, 0, 1, 4,
    3, 1, 2, 3, 3, 4, 3, 10, 4, 8, 3, 3, 2, 2, 2, 5, 3, 20, 3, 2, 24,
  ],
  // Players who solved each of Chromatron 1's 50 levels.
  solvers: [
    74, 65, 58, 52, 45, 40, 38, 35, 28, 23, 17, 8, 9, 10, 9, 8, 6, 7, 6, 6, 5, 3, 6, 3, 3, 4, 4, 3, 3, 2, 2, 2, 3, 2, 3, 2, 2, 3, 2, 2, 2, 3, 3, 3, 2,
    2, 3, 3, 2, 2,
  ],
  // Per game, from Oct 17 (when GA4 began to keep the game): levels solved and players who solved one.
  games: [
    { name: "Chromatron 1", solved: 741, players: 78 },
    { name: "Chromatron 2", solved: 94, players: 3 },
    { name: "Chromatron 3", solved: 15, players: 2 },
    { name: "Chromatron 4", solved: 60, players: 1 },
  ],
  // Visitors per country, placed at a populous point of it (longitude, latitude).
  countries: [
    { name: "Czechia", visitors: 30, at: [15.5, 49.9] },
    { name: "United States", visitors: 24, at: [-95, 38] },
    { name: "China", visitors: 19, at: [113, 31] },
    { name: "Taiwan", visitors: 15, at: [121, 23.8] },
    { name: "Poland", visitors: 7, at: [20, 52] },
    { name: "Germany", visitors: 5, at: [10, 51] },
    { name: "Hong Kong", visitors: 4, at: [114.2, 22.3] },
    { name: "Finland", visitors: 3, at: [25, 61] },
    { name: "Brazil", visitors: 2, at: [-47, -18] },
    { name: "Italy", visitors: 2, at: [12.5, 42.5] },
    { name: "Canada", visitors: 1, at: [-79.4, 43.7] },
    { name: "Greece", visitors: 1, at: [23, 38.5] },
    { name: "Hungary", visitors: 1, at: [19.5, 47.2] },
    { name: "Japan", visitors: 1, at: [139, 36] },
    { name: "Russia", visitors: 1, at: [37.6, 55.8] },
    { name: "Singapore", visitors: 1, at: [103.8, 1.4] },
    { name: "South Korea", visitors: 1, at: [127, 37.5] },
    { name: "Sweden", visitors: 1, at: [18, 59.3] },
    { name: "United Kingdom", visitors: 1, at: [-1.5, 52.5] },
  ],
};

// Land on a 160 × 60 grid of 2.25° cells from 180° W and 80° N (Natural Earth's public-domain
// 1:110m land, sampled at each cell's centre): one hex string a row, the top bit the west edge.
const LAND = {
  step: 2.25,
  top: 80,
  rows: [
    "0000000063bc7ffffe0007800000001600000000", "0000003106f87ffffc00000000060007c0000000",
    "00000040000001fffe000000004003ff80000000", "000000ff98fe01fff800000001817fffff83c000",
    "00ff878fee1fc0fffc00007c00037ffffffffe08", "c1fffffefff2e0ff800003ffcbff7fffffffffff",
    "23ffffffff81d07c03c007de3fffffffffffffff", "08ffffffff00e07800001f3fffffffffffffffff",
    "01fffffffc07801800003f7ffffffffffffff9f0", "00301ffffe07f0000000163ffffffffffffe0100",
    "004007ffff83f80000060a7ffffffffffff80700", "000003ffffe7fe0000090dfffffffffffff80600",
    "000001fffff7fe000003bfffffffffffffff0400", "0000007fffffc2000000fffffffffffffffd0000",
    "0000003fffffe1800001fffffffffffffffd0000", "0000007fffffd8000001f9f9fffffffffff80000",
    "0000007fffff8000000f84f03fffffffffc30000", "0000007ffffe0000000f0167ffffffffff820000",
    "0000007ffffe0000000f006ffffffffff0820000", "0000003ffffc00000004f802fffffffffcce0000",
    "0000001ffff800000007f800fffffffffc180000", "0000000ffff00000000ffe61fffffffffc000000",
    "00000003fd100000000ffffcfbfffffffc000000", "00000005f8100000003ffffefcfffffffc000000",
    "00000002f8000000007fffff7e83fffff8000000", "0000000078080000007fffff7fc1ff7fe4000000",
    "0000000078820000007fffff3fc0fe7e00000000", "000000003f842000007fffffbf80f83e00000000",
    "0000000003000000007fffff9e00703f04000000", "0000000000e00000007ffffff800700f82000000",
    "0000000000210000007fffffe200200303000000", "00000000000bf800003ffffffc00200008000000",
    "000000000003fc00001ffffffc00100801000000", "000000000003ff8000083ffff800001418000000",
    "000000000007ff8000000ffff000001c70000000", "00000000000fffc000000fffe000000cf0000000",
    "00000000000ffff000000fffc000000674140000", "00000000000ffffe000007ffc0000002060f9000",
    "00000000000fffff000003ff800000014003c000", "000000000007ffff000003ffc000000008014100",
    "000000000007ffff000003ffc000000000000000", "000000000003fffe000003ffc000000000310000",
    "000000000001fffe000007ffc400000001f98000", "000000000000fffe000007ff0c00000003ff8000",
    "0000000000007ffc000003fe0c00000007ffc000", "0000000000007ff8000003ff180000001fffe000",
    "0000000000007fe0000003fe180000003ffff000", "0000000000007fc0000001fe000000001ffff000",
    "000000000000ffc0000001fc000000001ffff000", "000000000000ff80000000f8000000001ffff000",
    "000000000000ff00000000f0000000001e0fe000", "000000000000fe0000000000000000000003e004",
    "000000000001fc0000000000000000000001c002", "000000000001f000000000000000000000000002",
    "000000000000f000000000000000000000004008", "000000000001e000000000000000000000000030",
    "000000000001e000000000000000000000000000", "000000000003c000000000000000000000000000",
    "0000000000018400000000000000000000000000", "000000000001c000000000000000000000000000",
  ],
};
const landAt = (col, row) => (parseInt(LAND.rows[row][col >> 2], 16) >> (3 - (col & 3))) & 1;

// The posters' palette: one cool-to-hot scale for every chart, from the lasers' blue through
// violet and red to their yellow, and the type's inks.
const RED = CHANNEL_RGB[1];
const BLUE = [70, 130, 255];
const YELLOW = [255, 220, 40];
const HEAT = [BLUE, [170, 80, 255], RED, YELLOW];
const heat = (t) => {
  const at = Math.min(1, Math.max(0, t)) * (HEAT.length - 1);
  const i = Math.min(HEAT.length - 2, Math.floor(at));
  const k = at - i;
  return HEAT[i].map((c, j) => c + (HEAT[i + 1][j] - c) * k);
};
const lifted = (rgb) => rgb.map((c) => c + (255 - c) * 0.35);
// The colour of a value `v` in a chart whose largest is `max`, the same rule on every poster.
const tone = (v, max) => heat(Math.sqrt(v / max));
const INK = "#ffffff";
const SOFT = "rgba(200, 212, 245, 0.92)";
const MUTED = "rgba(160, 174, 214, 0.9)";

const WIDTH = 1440;
const HEIGHT = 2400;
const LEFT = 120;
const RIGHT = WIDTH - 120;
const format = (n) => n.toLocaleString("en-US");

// The posters' head: CHROMATRON as on the cover, the title's lines under it as wide as it at
// most, and two typeset lines. Returns the bottom of the last.
function header(ctx, lit, title, sub, note) {
  const cx = WIDTH / 2;
  const block = RIGHT - LEFT;
  const top = 170;
  const capTop = block / layoutLine("CHROMATRON", { track: 0.36 }).width;
  drawLettering(lit, "CHROMATRON", cx, top, { cap: capTop, track: 0.36, align: "center", stroke: 5.6, target: 3 });
  const cap = Math.min(104, ...title.map((line) => block / layoutLine(line, { track: 0.3 }).width));
  let y = top + capTop + 78;
  title.forEach((line, i) => {
    if (i) y += cap * 1.4;
    drawLettering(lit, line, cx, y, { cap, track: 0.3, align: "center", stroke: 5.6 });
  });
  const subTop = y + cap + 104;
  drawZhLine(ctx, lit, sub, cx, subTop, { size: 50, weight: 600, spacing: 0.01, align: "center", color: INK, glow: 0.18 });
  drawZhLine(ctx, lit, note, cx, subTop + 66, { size: 38, weight: 500, spacing: 0.01, align: "center", color: SOFT, glow: 0 });
  return subTop + 66;
}

// The common ground of every poster: the background and drifting motes.
function ground(ctx, lit) {
  drawBackground(ctx, { width: WIDTH, height: HEIGHT, cx: WIDTH / 2, cy: 560, grain: 0.05 });
  drawMotes(lit, { width: WIDTH, height: HEIGHT, size: 2.4, count: 60, seed: 4, alpha: 0.45 });
}

// A straight beam from (x0, y0) to (x1, y1), `t` px wide, in one colour or (tint null) white.
function beam(lit, x0, y0, x1, y1, t, tint, intensity = 1) {
  const path = new Path2D();
  path.moveTo(x0, y0);
  path.lineTo(x1, y1);
  drawBeamPath(lit, path, t, { tint, intensity });
}

// A data bar from (x0, y0) to (x1, y1), `w` px wide: crisp and rounded on the page, with a faint
// halo of its colour in the light.
function bar(ctx, lit, x0, y0, x1, y1, w, rgb) {
  for (const [c, width, style] of [
    [lit, w * 3, rgba(rgb, 0.12)],
    [ctx, w, rgba(lifted(rgb), 0.95)],
  ]) {
    c.save();
    c.lineCap = "round";
    c.strokeStyle = style;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x0, y0);
    c.lineTo(x1, y1);
    c.stroke();
    c.restore();
  }
}

// A section's heading: a typeset line and a short beam rule under it.
function heading(ctx, lit, text, y) {
  drawCaption(ctx, text, LEFT, y, { size: 44, weight: 600, color: INK });
  beam(lit, LEFT, y + 26, LEFT + 90, y + 26, 2.4, null, 0.8);
}

// A faint baseline across the chart.
function baseline(ctx, y) {
  ctx.save();
  ctx.fillStyle = "rgba(150, 170, 230, 0.28)";
  ctx.fillRect(LEFT, y, RIGHT - LEFT, 2);
  ctx.restore();
}

const day = (i) => new Date(DATA.firstDay + i * 86_400_000);
const dayName = (i) => day(i).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

const numbers = {
  width: WIDTH,
  height: HEIGHT,
  scan: PAGE_URL,
  draw(ctx) {
    const light = lightFor(WIDTH, HEIGHT);
    const lit = light.begin();
    ground(ctx, lit);
    const days = DATA.daily.length;
    header(ctx, lit, ["BY THE NUMBERS"], `The remake's first ${Math.round(days / 7)} weeks in the browser`, DATA.period);

    // Four figures, two by two: a lettered number over its label.
    const stats = [
      [DATA.visitors, "visitors"],
      [DATA.players, "players solved a level"],
      [DATA.levelsSolved, "levels solved"],
      [DATA.countries.length, "countries"],
    ];
    const cellW = (RIGHT - LEFT) / 2;
    const labels = [];
    stats.forEach(([value, label], i) => {
      const cx = LEFT + cellW * (i % 2) + cellW / 2;
      const top = 700 + Math.floor(i / 2) * 300;
      drawLettering(lit, String(value), cx, top, { cap: 150, track: 0.3, align: "center", stroke: 7 });
      labels.push([label, cx, top + 222]);
    });

    // Visitors per day: one bar a day, rising from the baseline.
    const chartTop = 1430;
    const chartBottom = 1850;
    const max = Math.max(...DATA.daily);
    const step = (RIGHT - LEFT) / days;
    const xAt = (i) => LEFT + step * (i + 0.5);
    const yAt = (v) => chartBottom - (v / max) * (chartBottom - chartTop);
    DATA.daily.forEach((v, i) => {
      if (v > 0) bar(ctx, lit, xAt(i), chartBottom - 4, xAt(i), yAt(v), 7, tone(v, max));
    });
    const peaks = DATA.daily.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 2);

    heading(ctx, lit, "Visitors per day", 1340);
    light.composite(ctx, { glowRadius: 12, bloomRadius: 90, bloom: 0.75 });
    for (const [label, cx, y] of labels) drawCaption(ctx, label, cx, y, { size: 40, weight: 500, align: "center", color: SOFT });
    baseline(ctx, chartBottom);
    for (const [v, i] of peaks) drawCaption(ctx, `${v}`, xAt(i), yAt(v) - 24, { size: 36, weight: 600, align: "center", color: INK });
    const ticks = [0, ...DATA.daily.map((_, i) => i).filter((i) => i > 3 && day(i).getUTCDate() === 1), days - 1];
    ticks.forEach((i, k) => {
      const align = k === 0 ? "left" : k === ticks.length - 1 ? "right" : "center";
      const x = k === 0 ? LEFT : k === ticks.length - 1 ? RIGHT : xAt(i);
      drawCaption(ctx, dayName(i), x, chartBottom + 52, { size: 32, weight: 500, align, color: MUTED });
    });
    scanFooter(ctx, light);
  },
};

// The footer, with its own light pass over what is already drawn.
function scanFooter(ctx, light) {
  const lit = light.begin();
  const footer = scanFooterLight(lit, { width: WIDTH });
  light.composite(ctx, { glowRadius: 12, bloomRadius: 90, bloom: 0.75 });
  scanFooterCrisp(ctx, footer);
}

const progress = {
  width: WIDTH,
  height: HEIGHT,
  scan: PAGE_URL,
  draw(ctx) {
    const light = lightFor(WIDTH, HEIGHT);
    const lit = light.begin();
    ground(ctx, lit);
    const levels = DATA.solvers.length;
    header(ctx, lit, ["HOW FAR", "PLAYERS GET"], "Players who solved each level of Chromatron 1", `${levels} levels · ${DATA.period}`);

    // One bar per level.
    const chartTop = 880;
    const chartBottom = 1330;
    const max = Math.max(...DATA.solvers);
    const step = (RIGHT - LEFT) / levels;
    const xAt = (level) => LEFT + step * (level - 0.5);
    const yAt = (v) => chartBottom - (v / max) * (chartBottom - chartTop);
    DATA.solvers.forEach((v, i) => {
      const level = i + 1;
      bar(ctx, lit, xAt(level), chartBottom - 5, xAt(level), yAt(v), 10, tone(v, max));
    });

    // Levels solved per game: a bar per game, as long as its count.
    const games = DATA.games;
    const most = Math.max(...games.map((g) => g.solved));
    const barLeft = 470;
    const barSpan = 560;
    const rowY = (i) => 1590 + i * 92;
    games.forEach((g, i) => {
      const y = rowY(i) - 14;
      bar(ctx, lit, barLeft, y, barLeft + Math.max(6, (g.solved / most) * barSpan), y, 12, tone(g.solved, most));
    });

    heading(ctx, lit, "Levels solved per game", 1490);
    light.composite(ctx, { glowRadius: 12, bloomRadius: 90, bloom: 0.75 });
    baseline(ctx, chartBottom);
    const v = (level) => DATA.solvers[level - 1];
    const note = (level, text, { align = "left", dx = 22, dy = 0 } = {}) => {
      const x = xAt(level) + (align === "left" ? dx : -dx);
      drawCaption(ctx, String(v(level)), x, yAt(v(level)) + 12 + dy, { size: 48, weight: 700, align, color: INK });
      drawCaption(ctx, text, x, yAt(v(level)) + 56 + dy, { size: 32, weight: 500, align, color: SOFT });
    };
    note(1, "solved level 1");
    note(12, `solved level 12, down from ${v(11)} on level 11`, { dy: yAt(v(11)) - yAt(v(12)) - 150 });
    note(levels, `solved level ${levels}`, { align: "right", dy: -150 });
    for (const level of [1, 10, 20, 30, 40, 50]) {
      drawCaption(ctx, level === 1 ? "Level 1" : String(level), level === 1 ? LEFT : xAt(level), chartBottom + 50, { size: 32, weight: 500, align: level === 1 ? "left" : "center", color: MUTED });
    }

    games.forEach((g, i) => {
      const y = rowY(i);
      drawCaption(ctx, g.name, LEFT, y, { size: 38, weight: 500, color: SOFT });
      const end = barLeft + Math.max(6, (g.solved / most) * barSpan) + 28;
      const w = drawCaption(ctx, format(g.solved), end, y, { size: 38, weight: 700, color: INK });
      drawCaption(ctx, `· ${g.players} ${g.players === 1 ? "player" : "players"}`, end + w + 12, y, { size: 32, weight: 500, color: MUTED });
    });
    drawCaption(ctx, "Per game from Oct 17, when the game was first recorded", LEFT, 1930, { size: 28, weight: 500, color: MUTED });
    scanFooter(ctx, light);
  },
};

const world = {
  width: WIDTH,
  height: HEIGHT,
  scan: PAGE_URL,
  draw(ctx) {
    const light = lightFor(WIDTH, HEIGHT);
    const lit = light.begin();
    ground(ctx, lit);
    const countries = DATA.countries;
    const headBottom = header(ctx, lit, [`PLAYED IN ${countries.length}`, "COUNTRIES/REGIONS"], `${DATA.visitors} visitors · ${DATA.period}`, "Each light is a country or region, sized and colored by its visitors");
    const most = countries[0].visitors;
    const heatOf = (n) => tone(n, most);

    // The map: a dot per land cell, and a light per country.
    const cols = LAND.rows[0].length * 4;
    const rows = LAND.rows.length;
    const pitch = 1320 / cols;
    const mapLeft = (WIDTH - cols * pitch) / 2;
    const mapTop = headBottom + 90;
    const at = ([lon, lat]) => [mapLeft + ((lon + 180) / LAND.step) * pitch, mapTop + ((LAND.top - lat) / LAND.step) * pitch];
    ctx.save();
    ctx.fillStyle = "rgba(130, 150, 215, 0.34)";
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        if (!landAt(c, r)) continue;
        ctx.beginPath();
        ctx.arc(mapLeft + (c + 0.5) * pitch, mapTop + (r + 0.5) * pitch, pitch * 0.24, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    const radius = (n) => 5 + Math.sqrt(n) * 5;
    // Only a faint halo goes into the light; the circles themselves are drawn crisp after it.
    for (const country of countries) {
      const [x, y] = at(country.at);
      drawGlow(lit, x, y, radius(country.visitors) * 1.8, heatOf(country.visitors), 0.12);
    }

    // The key: the scale as a bar, from one visitor to the most.
    const keyY = mapTop + rows * pitch + 40;
    const keyLeft = RIGHT - 540;
    const keyRight = keyLeft + 360;
    const scale = (alpha, lift = 0) => {
      const g = ctx.createLinearGradient(keyLeft, 0, keyRight, 0);
      for (let i = 0; i <= 12; i += 1) {
        const rgb = heat(i / 12).map((c) => c + (255 - c) * lift);
        g.addColorStop(i / 12, rgba(rgb, alpha));
      }
      return g;
    };
    for (const [c, width, alpha, lift] of [[lit, 30, 0.12, 0], [ctx, 10, 0.95, 0.35]]) {
      c.save();
      c.lineCap = "round";
      c.strokeStyle = scale(alpha, lift);
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(keyLeft, keyY);
      c.lineTo(keyRight, keyY);
      c.stroke();
      c.restore();
    }

    // The leading countries and regions, ranked, each a bar as long as its count.
    const top = countries.slice(0, 8);
    const barLeft = 470;
    const barSpan = 640;
    const rowY = (i) => 1480 + i * 60;
    top.forEach((c, i) => {
      const y = rowY(i) - 13;
      bar(ctx, lit, barLeft, y, barLeft + (c.visitors / most) * barSpan, y, 10, heatOf(c.visitors));
    });

    light.composite(ctx, { glowRadius: 12, bloomRadius: 90, bloom: 0.75 });
    // The circles, largest first so the small ones stay on top: a translucent fill and a crisp rim.
    ctx.save();
    for (const country of countries) {
      const [x, y] = at(country.at);
      const r = radius(country.visitors);
      const tint = heatOf(country.visitors);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(tint, 0.28);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = rgba(lifted(tint), 0.95);
      ctx.stroke();
    }
    ctx.restore();
    // The four biggest, named on the map.
    const tags = { "Czechia": [-30, -58, "right"], "United States": [0, -70, "center"], "China": [-40, -64, "right"], "Taiwan": [52, 40, "left"] };
    for (const country of countries) {
      const tag = tags[country.name];
      if (!tag) continue;
      const [x, y] = at(country.at);
      drawCaption(ctx, `${country.name} ${country.visitors}`, x + tag[0], y + tag[1], { size: 32, weight: 600, align: tag[2], color: INK });
    }
    top.forEach((c, i) => {
      const y = rowY(i);
      drawCaption(ctx, c.name, LEFT, y, { size: 36, weight: 500, color: SOFT });
      drawCaption(ctx, String(c.visitors), barLeft + (c.visitors / most) * barSpan + 26, y, { size: 36, weight: 700, color: INK });
    });
    drawCaption(ctx, "1", keyLeft - 22, keyY + 11, { size: 30, weight: 600, align: "right", color: SOFT });
    drawCaption(ctx, `${most} visitors`, keyRight + 22, keyY + 11, { size: 30, weight: 600, color: SOFT });
    const rest = countries.slice(top.length);
    const restVisitors = rest.reduce((sum, c) => sum + c.visitors, 0);
    drawCaption(ctx, `and ${rest.length} more countries/regions with ${restVisitors} visitors between them`, LEFT, rowY(top.length) + 6, { size: 30, weight: 500, color: MUTED });
    scanFooter(ctx, light);
  },
};

// Each poster: { width, height, scan, draw(ctx) }, as STILLS in stills.mjs.
export const INSIGHTS = {
  "insights-numbers": numbers,
  "insights-progress": progress,
  "insights-world": world,
};
