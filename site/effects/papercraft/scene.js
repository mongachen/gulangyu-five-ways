// 鼓浪屿纸艺。harness.js 与 assets/lib 来自 papercraft 0.6.0 commit 5eea4eb，未改。
// 本文件是原创 scene，不导入 examples/。照片只作题材，不贴进卡片。
//
// BRIEF      鼓浪屿午后。必须认出：八卦楼红穹顶与弧形柱廊、成片红瓦洋房、棕榈庭院、海岸石堤。
//            日光岩用灰石纸片叠出，上面一个小亭，不是照片贴图。比例人只用来量尺寸。
// SUBJECT    先看见红穹顶，其次柱廊和红瓦，再次石堤与水面。
// STOCK      卡纸，纤维很轻
// PALETTE    ground #e4d4be  sea #7f9c99  seaDeep #4e7270  sand #e8d4ae
//            plaster #f6efe4  roof #c44738  roofDeep #8c3128  stone #d7cbb6
//            shutter #e4c27a  palm #3f6b4c  trunk #6b4a32  ink #3a291c
// LIGHT      harness 日间侧光，阴影暖褐
// LENS       pitch 48, dist 58
// FORMAT     1920x1080 静帧；12 秒 30fps 开合
// GROUND     浅石板，弯路，左侧撕边海水
// LAYOUT     路从右下码头弯向红穹顶；洋房夹路；日光岩纸石在穹顶右侧后方
// MOTION     铰链弹起；点击收平。无声音
// LIFE       棕榈叶、海鸥、少量庭院飞虫
// TYPES      穹顶=dome 切片；柱=十字；洋房=box fold；码头=platform；灌木=layered；岩=单卡
// SOUND      none
// BANNED     乡村例图配色、贴照片、天空、塑料高光
// QA         test；overview；midrise；spot=bagua；video=12
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, layeredCard, platform, boxFold } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';

const C = {
  ground: '#e4d4be', wash: '#d8c6aa', path: '#f4e7d2',
  sea: '#7f9c99', seaDeep: '#4e7270', foam: '#f3eee4', sand: '#e8d4ae',
  plaster: '#f6efe4', roof: '#c44738', roofDeep: '#8c3128',
  stone: '#d7cbb6', stoneDeep: '#b5a58c', shutter: '#e4c27a', glass: '#f2d7a2',
  palm: '#3f6b4c', palmB: '#6d8b52', trunk: '#6b4a32', ink: '#3a291c',
  shirt: '#f7f1e4', hat: '#e7d3a6', trousers: '#4d5c68',
};

const laneX = (z) => 6.4 + z * 0.18 + Math.sin(z * 0.16) * 2.1 + Math.sin(z * 0.07 + 0.8) * 1.2;
const coastX = (z) => -10 + Math.sin(z * 0.09) * 2.2;
const HERO_AT = [laneX(1.5) + 1.2, 1.5];
const BAGUA = [laneX(-13) - 0.6, -13];
const ROCK = [BAGUA[0] + 9.5, BAGUA[1] - 2.4];

const H = createHarness({
  ground: C.ground,
  view: { pitch: 46, dist: 42, target: [3.2, 2.4, -8] },
  bounds: { x0: -64, x1: 64, z0: -62, z1: 38 },
  play: true,
  walkArea: { x0: -4, x1: 22, z0: -16, z1: 11 },
  camBox: { x0: 0, x1: 10, z0: -12, z1: -1 },
  subject: HERO_AT,
});
const { walk, flags } = H;
const popup = (pts, paint, o = {}) => H.popup(pts, paint, o);
const D = P2.draw2;
let rnd = P2.rng(17);

H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, band, ribbon }) => {
  washes([C.wash, C.wash, '#e7d8c0', C.wash, '#efe2cc']);
  torn(band(coastX, (z) => 6.4 + Math.sin(z * 0.2) * 0.6), '#f4ead8');
  torn(band(coastX, (z) => 4.8 + Math.sin(z * 0.15) * 0.4), C.sea, 'rgba(244,238,228,0.3)');
  ribbon((z) => coastX(z) - 2.2, 3.4, P2.rgba(C.seaDeep, 0.55), undefined, undefined, 0.3);
  for (let k = 0; k < 70; k++) {
    const z = -36 + r() * 64, x = coastX(z) - r() * 3.6, l = (0.6 + r() * 1.2) * ppu;
    g.strokeStyle = P2.rgba(k % 3 ? C.foam : C.seaDeep, 0.7);
    g.lineWidth = 0.09 * ppu;
    g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.12 * ppu, X(x) + l / 2, Z(z)); g.stroke();
  }
  torn(band((z) => coastX(z) + 4.2, () => 1.3), C.sand);
  torn(band(laneX, () => 1.25), C.path);
  ribbon(laneX, 0.46, P2.rgba('#fbf4e8', 0.5), undefined, undefined, 0.12);
  const courts = [[BAGUA[0] + 0.4, BAGUA[1] + 1.6, 8.5, 6.2], [3.2, -1.5, 7, 5]];
  for (const [fx, fz, fw, fd] of courts) {
    torn([[-fw / 2, -fd / 2], [fw / 2, -fd / 2], [fw / 2, fd / 2], [-fw / 2, fd / 2]].map(([u, v]) => [fx + u, fz + v]), P2.rgba(C.stone, 0.5));
  }
});

const felt = (col) => (P) => {
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.45);
  P.felt(0.4);
  P.innerShade(P2.shade(col, -0.5), { alpha: 0.26, blurPx: 8 });
};
function mound(w, h, lobes = 6) { return P2.roughen(P2.shape.mound(rnd, { w, h, lobes, depth: 0.16 }), rnd); }

function palmOutline(h) {
  const c = h * 0.55;
  return P2.fromDrawing((g) => {
    D.rect(g, -0.16, 0, 0.32, c + 0.2);
    D.poly(g, [[-0.2, c], [-h * 0.34, c + h * 0.16], [-h * 0.16, c + h * 0.34], [0, c + h * 0.12], [h * 0.16, c + h * 0.34], [h * 0.34, c + h * 0.16], [0.2, c]]);
  }, { w: h * 0.8, h: h * 0.95, name: 'palm' });
}
const palmPaint = (P) => {
  P.gradient(P2.shade(C.palm, 0.12), P2.shade(C.palm, -0.18), 0.35);
  P.draw(() => {
    const { g, box } = P;
    g.fillStyle = C.trunk;
    g.fillRect(box.x0 + box.w * 0.4, box.y0, box.w * 0.2, box.h * 0.58);
    g.fillStyle = '#f6f1e6';
    for (let i = 0; i < 4; i++) g.fillRect(box.x0 + box.w * 0.4, box.y0 + box.h * (0.08 + i * 0.11), box.w * 0.2, box.h * 0.018);
  });
  P.marks('leaf', { color: P2.shade(C.palmB, 0.05), alpha: 0.45, size: 0.1, region: { ...P.box, y0: P.box.y0 + P.box.h * 0.45 } });
  P.innerShade('#1d3324', { alpha: 0.22, blurPx: 6 });
};
function palm(x, z, scale = 1) {
  const h = 6.2 + rnd() * 1.4;
  popup(palmOutline(h), palmPaint, { x, z, cross: true, scale, sway: 0.28, solid: 0.25, res: 0.8 });
}

function hedge(x, z, scale = 1) {
  const w = 2.2 + rnd() * 0.7;
  const paint = (col) => (P) => {
    P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.16), 0.5);
    P.marks('scallop', { color: P2.shade(col, -0.25), alpha: 0.4, size: 0.1 });
    P.innerShade('#1d3324', { alpha: 0.25, blurPx: 6 });
  };
  const node = layeredCard([
    { pts: mound(w, w * 0.4, 6), paint: paint(C.palm) },
    { pts: mound(w * 0.68, w * 0.26, 5), paint: paint(C.palmB), z: 0.26 },
  ], H.cardOpts(x, z, scale));
  return popup(null, null, { node, height: w * 0.42, x, z, scale, sway: 0.2 });
}
function rockCard(x, z, scale = 1, col = C.stoneDeep) {
  const w = 1.7 + rnd() * 1.2;
  popup(mound(w, w * 0.62, 4), (P) => {
    P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.18), 0.5);
    P.marks('tick', { color: P2.rgba(C.ink, 0.35), alpha: 0.4, size: 0.05 });
    P.innerShade(C.ink, { alpha: 0.22, blurPx: 6 });
  }, { x, z, yaw: rnd(), scale, solid: 0.28 });
}
function wave(x, z) {
  popup(P2.fromDrawing((g) => D.poly(g, [[-1.2, 0.1], [-0.3, 0.5], [0.4, 0.16], [1.15, 0.55], [1.15, 0], [-1.2, 0]]), { w: 2.4, h: 0.65, name: 'wave' }),
    (P) => { P.gradient(C.foam, C.sea, 0.35); P.marks('wave', { color: C.foam, alpha: 0.75, size: 0.12 }); },
    { x, z, sway: 0.5, scale: 0.85 + rnd() * 0.35 });
}
const roofPaint = (P) => {
  P.fill(C.roofDeep);
  P2.scallopTiles(P, P.box, { color: C.roof, rows: 5 });
};
function wallPaint(brick) {
  return (P) => {
    const { box, g } = P;
    P.gradient(brick ? '#c46856' : '#f7f0e4', brick ? '#8d3d34' : '#e6d4ba', 0.5);
    P.felt(0.3);
    if (brick) P.marks('brick', { color: '#6e2e28', alpha: 0.4, size: 0.07 });
    P.draw(() => {
      for (let i = 0; i < 3; i++) {
        const x = box.x0 + box.w * (0.16 + i * 0.28), y = box.y0 + box.h * 0.32;
        const w = box.w * 0.16, h = box.h * 0.38;
        g.fillStyle = C.shutter; g.fillRect(x, y, w, h);
        g.strokeStyle = P2.rgba(C.ink, 0.4); g.lineWidth = Math.max(1, box.w * 0.01);
        for (let s = 1; s < 4; s++) { const yy = y + h * s / 4; g.beginPath(); g.moveTo(x + 1, yy); g.lineTo(x + w - 1, yy); g.stroke(); }
      }
    });
    P.innerShade(C.ink, { alpha: 0.2, blurPx: 7 });
  };
}
function villa(x, z, yaw, brick) {
  const node = boxFold({
    w: 4.4, d: 3.3, wallH: 2.5, roofH: 1.45, overhang: 0.26,
    paper: H.paper, seed: Math.round(40 + x * 3 + z),
    paints: { front: wallPaint(false), gable: wallPaint(brick), roof: roofPaint },
    print: H.cardOpts(x, z),
  });
  popup(null, null, { node, height: 4.1, x, z, yaw, solid: 2.1 });
}
function columnOutline(h) {
  return P2.fromDrawing((g) => {
    D.rect(g, -0.16, 0, 0.32, h);
    D.rect(g, -0.3, 0, 0.6, 0.18);
    D.rect(g, -0.28, h * 0.78, 0.56, h * 0.22);
  }, { w: 0.7, h, name: 'column' });
}
const columnPaint = (P) => {
  P.gradient('#f8f2e8', '#d9ccb6', 0.4);
  P.felt(0.3);
  P.marks('stripe', { color: '#cbb89a', alpha: 0.25, size: 0.045, angle: Math.PI / 2 });
  P.innerShade('#6a5340', { alpha: 0.28, blurPx: 5 });
};

function bagua(x, z) {
  const W = 7.4, D = 6.4, HH = 1.25;
  const deck = platform({
    w: W, d: D, h: HH, paper: H.paper, seed: 41,
    paints: {
      face: (P) => { P.gradient(C.stone, C.stoneDeep, 0.45); P.marks('brick', { color: P2.rgba(C.ink, 0.45), alpha: 0.35, size: 0.08 }); P.innerShade(C.ink, { alpha: 0.22, blurPx: 6 }); },
      deck: felt(C.stone),
      support: felt(C.stoneDeep),
    },
    print: H.cardOpts(x, z),
  });
  popup(null, null, { node: deck, height: HH, x, z, level: true, self: true, solid: 3.3 });
  walk.add(deck);
  const parent = deck.userData.deck;
  const cz = -D / 2;
  H.dome(0, cz + 0.2, { r: 2.05, h: 2.15, n: 5, paint: roofPaint, parent });
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * 0.15 + (i / 8) * Math.PI * 0.7;
    popup(columnOutline(2.05), columnPaint, {
      parent, x: Math.cos(a) * 2.55 - 0.1, z: cz + Math.sin(a) * 1.55,
      cross: true, yaw: a, res: 0.8,
    });
  }
  H.spots.bagua = [x, z];
}

function pier(x, z) {
  const node = platform({
    w: 5.4, d: 2.1, h: 0.65, paper: H.paper, seed: 70,
    paints: { face: felt(C.stoneDeep), deck: felt('#c6a678'), support: felt(C.trunk) },
    print: H.cardOpts(x, z),
  });
  popup(null, null, { node, height: 0.65, x, z, level: true, self: true });
  walk.add(node);
  popup(P2.fromDrawing((g) => { D.rect(g, -1.05, 0, 2.1, 1.15, 0.06); D.poly(g, [[-1.25, 1.1], [0, 1.7], [1.25, 1.1]]); }, { w: 2.6, h: 1.75, name: 'shelter' }),
    (P) => { P.gradient(C.plaster, '#e7d5be', 0.4); P2.scallopTiles(P, { ...P.box, y0: P.box.y0 + P.box.h * 0.58 }, { color: C.roof, rows: 3 }); },
    { parent: node.userData.deck, x: 0.1, z: -0.35 });
  H.spots.pier = [x, z];
}

function sunlightRock(x, z) {
  const cols = ['#cfc3ae', '#b7ab96', '#ddd2be', '#a89884'];
  for (let i = 0; i < 6; i++) rockCard(x + (i - 2.5) * 0.85, z + (i % 2) * 0.55 - 0.2, 1.15 + (i % 3) * 0.18, cols[i % cols.length]);
  popup(P2.fromDrawing((g) => { D.rect(g, -0.35, 0, 0.7, 0.7); D.poly(g, [[-0.55, 0.65], [0, 1.15], [0.55, 0.65]]); }, { w: 1.2, h: 1.2, name: 'summit' }),
    (P) => { P.gradient(C.plaster, C.stone, 0.4); P2.scallopTiles(P, { ...P.box, y0: P.box.y0 + P.box.h * 0.55 }, { color: C.roof, rows: 2 }); },
    { x, z: z - 0.15, scale: 0.85 });
  H.spots.rock = [x, z];
}

function heroDoll() {
  const g = new H.THREE.Group(), body = new H.THREE.Group(); g.add(body);
  const PROFILE = -Math.PI / 2, T = 0.05, GAP = 0.03;
  const card = ([pts, paint], seed, { x = 0, y = 0, z = 0, ry = 0, parent = body, back = 'mirror', name = '' } = {}) => {
    const m = makeCard(pts, { paint, paper: H.paper, thickness: T, edgeWidth: 0.04, pxPerUnit: 56, seed, back, folds: [] });
    m.position.set(x, y, z); m.rotation.y = ry; m.name = name; parent.add(m); return m;
  };
  const ext = (pts) => pts.reduce((e, [x, y]) => ({ x0: Math.min(e.x0, x), x1: Math.max(e.x1, x), y1: Math.max(e.y1, y) }), { x0: 1e9, x1: -1e9, y1: -1e9 });
  const behind = (pts, z0) => z0 - T / 2 - GAP - ext(pts).x1;
  const plain = (c) => (P) => { P.gradient(P2.shade(c, 0.06), P2.shade(c, -0.1), 0.5); P.felt(0.3); };
  const shirt = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.shirt); D.rect(gg, -0.34, 0, 0.68, 1.05, 0.14);
    gg.fillStyle = ink(C.ink, 'print'); D.rect(gg, -0.03, 0.28, 0.06, 0.5);
  }, { w: 0.76, h: 1.1, name: 'shirt' });
  card(shirt, 1, { y: 0.86, z: 0, back: plain('#eadcc8'), name: 'shirt' });
  const side = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink('#efe4d4'); D.rect(gg, -0.18, 0, 0.36, 1.0, 0.1); }, { w: 0.42, h: 1.05, name: 'side' });
  card(side, 2, { y: 0.88, z: behind(side[0], 0), ry: PROFILE, name: 'shirt side' });
  const legF = (i) => P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(C.trousers); D.rect(gg, -0.09, 0.14, 0.18, 0.74); gg.fillStyle = ink('#5c4632'); D.rect(gg, -0.11, 0, 0.22, 0.18, 0.04); }, { w: 0.26, h: 0.92, name: `leg ${i}` });
  const legs = [-0.18, 0.18].map((x, i) => {
    const hip = new H.THREE.Group(); hip.position.set(x, 0.92, -0.14); body.add(hip);
    const lf = legF(i);
    card(lf, 10 + i, { y: -0.9, parent: hip, name: `leg ${i}` });
    return hip;
  });
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#f0d2b4'); D.ell(gg, 0, 0.28, 0.24, 0.26);
    gg.fillStyle = ink('#2a2118', 'print'); D.ell(gg, -0.08, 0.3, 0.025, 0.03); D.ell(gg, 0.08, 0.3, 0.025, 0.03);
  }, { w: 0.56, h: 0.6, name: 'face' });
  card(face, 3, { y: 1.78, z: 0.08, back: plain('#3a291c'), name: 'face' });
  const hat = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(C.hat); D.ell(gg, 0, 0.1, 0.36, 0.08); D.rect(gg, -0.18, 0.12, 0.36, 0.22, 0.08); }, { w: 0.78, h: 0.4, name: 'hat' });
  card(hat, 4, { y: 2.15, z: 0.14, name: 'hat' });
  const arm = (i) => P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(C.shirt); D.rect(gg, -0.07, 0.1, 0.14, 0.48, 0.05); gg.fillStyle = ink('#f0d2b4'); D.ell(gg, 0, 0.07, 0.06, 0.06); }, { w: 0.2, h: 0.62, name: `arm ${i}` });
  const arms = [-0.46, 0.46].map((x, i) => {
    const sh = new H.THREE.Group(); sh.position.set(x, 1.72, 0); body.add(sh);
    card(arm(i), 20 + i, { y: -0.58, parent: sh, name: `arm ${i}` });
    return sh;
  });
  const stepLen = 1.1, R = 0.55;
  const swing = (ph, gait) => { const u = (ph / Math.PI) % 2, A = gait * R; if (u >= 1) return A * (3 - 2 * u); const e = u * u * (3 - 2 * u); return A * (2 * e - 1); };
  g.userData.stride = (walked, gait) => {
    const ph = walked / stepLen * Math.PI, l0 = swing(ph, gait), l1 = swing(ph + Math.PI, gait);
    legs[0].rotation.x = -l0; legs[1].rotation.x = -l1;
    arms[0].rotation.x = l0 * 0.55; arms[1].rotation.x = l1 * 0.55;
    body.position.y = Math.abs(Math.sin(ph)) * 0.035 * gait;
  };
  return g;
}

const flowers = [];
function buildWorld() {
  bagua(BAGUA[0], BAGUA[1]);
  villa(laneX(-6) + 5.8, -6, -0.45, true);
  villa(laneX(3.5) + 5.2, 3.5, 0.3, false);
  H.spots.villa = [laneX(-6) + 5.8, -6];
  pier(laneX(8.5), 8.5);
  sunlightRock(ROCK[0], ROCK[1]);
  for (let z = -15; z <= 9; z += 3.1) {
    palm(laneX(z) - 2.8, z + 0.3, 0.82 + (Math.abs(z) % 3) * 0.04);
    if (z % 2 < 1.6) { hedge(laneX(z) + 2.5, z - 0.2, 0.9); flowers.push([laneX(z) + 2.5, z]); }
    else rockCard(laneX(z) + 2.2, z, 0.75);
  }
  for (let k = 0; k < 7; k++) wave(coastX(-18 + k * 5) - 1.1, -18 + k * 5);
  for (let k = 0; k < 5; k++) palm(coastX(-6 + k * 4) + 3.4, -6 + k * 4, 0.7);
  const doll = heroDoll();
  H.setHero(popup(null, null, { node: doll, height: 2.9, x: HERO_AT[0], z: HERO_AT[1], sway: 0.1, scale: 1.15 }), { stride: doll.userData.stride });
  H.spots.court = [laneX(-1), -1];
}

if (flags.TEST) {
  const doll = heroDoll();
  H.setHero(popup(null, null, { node: doll, height: 2.9, x: 1.2, z: -2, scale: 1.15 }), { stride: doll.userData.stride });
  bagua(0.5, -8);
  palm(-3.5, -4, 0.9);
  villa(6, -6, -0.3, true);
} else {
  buildWorld();
  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 11, wind: [0.3, 0.9] });
  life.fallers({ count: 22, cut: 'leaf', colors: [C.palm, C.palmB, '#234833'], size: [0.16, 0.26], land: 7 });
  life.flock({ size: 4, height: 3.8, colors: ['#f7f2e8', '#e6d8c4'], every: 20, cross: 11 });
  life.flyers({ count: 5, colors: ['#f6f0e4', C.shutter], anchors: flowers.slice(0, 5), roam: 1.1 });
  life.reset(H.target);
  H.onStep((_t, dt) => life.update(dt, H.target));
  H.onRestart(() => life.reset(H.target));
}
H.start();
