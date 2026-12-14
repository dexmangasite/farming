// server/start.mjs
import { WebSocketServer } from "ws";
import { createServer } from "node:http";
import { createHash as createHash2, timingSafeEqual } from "node:crypto";

// server/players.json
var players_default = [["Player", "a855db4267100344f526bcb98a8496efc3d8dda500bfb30ed18813c71500d7b0"], ["Player 1", "5cf00ff42103e3b22b6674349d22f5be89538a95d01ddea162f06d0876df86f1"], ["Player 2", "18aa09174322b7f68dbac11d4ca33d693ad3426d408f3dd9a00f5bfc35fab31c"], ["Player 3", "84a61157b5e46985675f333d643b1a39d7c8ef77b3df8423a51f9f60657d2335"], ["Player 4", "7b1c16855058e0c51886430cfd187827fcdd6422d1f13bdda6346606dc430bc9"]];

// config.mjs
var rules = {
  cap: 20,
  xp: Array.from({ length: 20 }, (_, i) => 36 + 14 * i),
  skillCap: 5,
  potential: 3,
  base: { maxHp: 100, maxMp: 60, atk: 12, def: 3, crit: 5, critDmg: 150, speed: 100, haste: 100, mining: 0 },
  perLevel: { maxHp: 12, maxMp: 5, atk: 3, def: 2 },
  increments: { maxHp: 6, maxMp: 4, atk: 1, def: 1, crit: 1, critDmg: 3, speed: 1, haste: 1 },
  pace: 5.45,
  road: 9.6,
  diagonal: 1.15,
  dash: 17,
  mpRegen: 5,
  regen: 3,
  iframe: 1.05,
  ranks: [1, 2, 4, 7, 10],
  upgrade: [[30, 1], [65, 2], [115, 3], [180, 4], [265, 5]],
  crops: [["L\xFAa m\xEC", 48, 10, 4], ["C\xE0 r\u1ED1t", 78, 25, 8], ["B\xED ng\xF4", 120, 50, 15], ["H\u01B0\u1EDBng d\u01B0\u01A1ng", 95, 36, 12], ["\u1EDAt \u0111\u1ECF", 64, 18, 6], ["B\u1EAFp c\u1EA3i", 86, 30, 10]],
  produce: { bonus: 0.2, boostBonus: 0.4, rare: 0.05, boostRare: 0.12, seed: 0.35 },
  status: { light: ["Soi s\xE1ng", "#ffcf62", 180, 0], burn: ["Ch\xE1y", "#ff9774", 3, 3], poison: ["\u0110\u1ED9c", "#c7f68c", 5, 2], slow: ["Ch\u1EADm", "#99dbff", 3, 0], sprint: ["T\u0103ng t\u1ED1c", "#fddb6d", 25, 0], shield: ["Khi\xEAn", "#94ffef", 18, 0] },
  powerStep: 0.22,
  cooldownStep: 0.07,
  rangeStep: 0.06,
  enhanceStep: 0.25
};
var activeDefs = {
  cast: ["Boomerang", "J", "N\xE9m r\u1ED3i thu v\u1EC1, nh\u1EB7t ng\u1ECDc v\xE0 nh\u1EDBt.", 1, 0, 1.22, 6.75],
  fire: ["H\u1ECFa c\u1EA7u", "K", "N\u1ED5 v\xE0 thi\xEAu \u0111\u1ED1t trong 3 gi\xE2y.", 1.65, 17, 2.8, 2.6],
  slash: ["Ch\xE9m", "Chu\u1ED9t", "Vung ki\u1EBFm c\u1EADn chi\u1EBFn, kh\xF4ng t\u1ED1n mana.", 1.05, 0, 0.48, 2.68],
  water: ["Th\u1EE7y tri\u1EC1u", "N\u01B0\u1EDBc", "\u0110\u1EA9y l\xF9i, l\xE0m \u01B0\u1EDBt v\xE0 t\u01B0\u1EDBi \u0111\u1EA5t.", 1.4, 20, 6, 4.8],
  lightning: ["S\xE9t li\xEAn ho\xE0n", "\u0110i\u1EC7n", "N\u1EA3y qua 4 qu\xE1i, m\u1EA1nh h\u01A1n 20% n\u1EBFu \u01B0\u1EDBt.", 1.6, 25, 7, 8],
  wind: ["L\u1ED1c gi\xF3", "Gi\xF3", "H\xFAt qu\xE1i v\xE0o t\xE2m l\u1ED1c.", 1.22, 14, 4, 3.5],
  earth: ["\u0110\u1ECBa ch\u1EA5n", "\u0110\u1EA5t", "L\xE0m cho\xE1ng qu\xE1i trong v\xF9ng.", 1.72, 19, 5, 3.5]
};
var passiveDefs = {
  vitality: { name: "Nh\u1EF1a s\u1ED1ng", bonus: { maxHp: 14, def: 1 }, level: 2, requires: "water" },
  precision: { name: "M\u1EAFt chim \u01B0ng", bonus: { crit: 3, critDmg: 8 }, level: 3, requires: "slash" }
};
var items = {};
function item(id, name, icon, category, max, rarity, price, desc, opts = {}) {
  items[id] = { id, name, icon, category, max, rarity, price, sale: Math.floor(price * 0.45), desc, durability: 0, level: 1, stats: {}, ...opts };
}
rules.crops.forEach(([name, , sale, cost], i) => {
  item("seed" + i, "H\u1EA1t " + name.toLowerCase(), "seed" + i, "seed", 64, 0, cost, "Ch\u1ECDn r\u1ED3i k\xE9o tr\xEAn \u0111\u1EA5t \u0111\u1EC3 gieo.", { k: i });
  item("crop" + i, name, "plant" + (3 * i + 2), "produce", 64, i === 2 ? 1 : 0, 0, "\u0110em b\xE1n \u1EDF ch\u1EE3 ho\u1EB7c t\xE1ch h\u1EA1t.", { sale, k: i });
});
item("gel", "Nh\u1EDBt Slime", "slime-green", "resource", 64, 1, 14, "B\xF3n v\xE0o c\xE2y non \u0111\u1EC3 l\u1EDBn nhanh g\u1EA5p \u0111\xF4i.");
item("wood", "G\u1ED7 th\xF4ng", "timber", "resource", 64, 0, 5, "D\xF9ng \u0111\u1EC3 gh\xE9p c\xF4ng c\u1EE5.");
item("stone", "\u0110\xE1 cu\u1ED9i", "rock2", "block", 64, 0, 8, "Gh\xE9p \u0111\xE1 v\xE0 g\u1ED7 th\xE0nh cu\u1ED1c.");
item("shard", "Tinh th\u1EC3 lam", "crystal", "resource", 64, 2, 26, "D\xF9ng \u0111\u1EC3 c\u01B0\u1EDDng h\xF3a ho\u1EB7c gh\xE9p trang b\u1ECB.");
item("red", "B\xECnh sinh l\u1EF1c", "red", "consumable", 16, 1, 14, "H\u1ED3i 45 HP v\xE0 gi\u1EA3i \u0111\u1ED9c.", { heal: 45 });
item("blue", "B\xECnh mana", "bluePotion", "consumable", 16, 1, 12, "H\u1ED3i 35 MP.", { mana: 35 });
item("tea", "Tr\xE0 l\xE1 non", "tea", "consumable", 16, 2, 22, "T\u0103ng 25% t\u1ED1c \u0111\u1ED9 \u0111i trong 25 gi\xE2y.", { buff: "sprint" });
item("ward", "B\xF9a h\u1ED9 m\u1EC7nh", "ward", "consumable", 16, 3, 45, "Gi\u1EA3m m\u1ED9t n\u1EEDa s\xE1t th\u01B0\u01A1ng trong 18 gi\xE2y.", { buff: "shield" });
item("hoe", "Cu\u1ED1c \u0111\xE1", "hoe", "tool", 1, 0, 34, "Thu ho\u1EA1ch v\xE0 t\u0103ng c\u01A1 h\u1ED9i th\xEAm n\xF4ng s\u1EA3n.", { durability: 80, harvest: 0.12 });
item("blade", "Ki\u1EBFm \u0111\u1ED3ng", "blade", "weapon", 1, 1, 65, "T\u0103ng s\u1EE9c m\u1EA1nh khi c\u1EA7m tr\xEAn tay.", { durability: 100, stats: { atk: 5 } });
item("star", "Ki\u1EBFm sao b\u0103ng", "star", "weapon", 1, 4, 380, "Ch\xED m\u1EA1ng cao, y\xEAu c\u1EA7u c\u1EA5p 4.", { durability: 210, stats: { atk: 15, crit: 7 }, level: 4 });
item("buckler", "Khi\xEAn g\u1ED7", "buckler", "shield", 1, 2, 80, "\u0110\u1EB7t \u1EDF tay ph\u1EE5 \u0111\u1EC3 t\u0103ng ph\xF2ng th\u1EE7.", { durability: 90, stats: { def: 4 } });
[["cap", "M\u0169 \u0111\u1ED3ng", 36, 1, 1, { def: 2 }], ["coat", "\xC1o gi\xE1p lam", 37, 2, 2, { def: 4, maxHp: 12 }], ["legs", "Qu\u1EA7n da", 38, 1, 1, { def: 2 }], ["boots", "Gi\xE0y l\u1ED1c", 39, 3, 3, { speed: 10, def: 2 }]].forEach(([id, name, slot, level, q, stats2]) => item(id, name, id, "armor", 1, q, 35 + 20 * q, "M\u1EB7c v\xE0o \u0111\xFAng \xF4 gi\xE1p.", { slot, level, stats: stats2, durability: 110 }));
var recipes = [
  ...rules.crops.map((_, i) => [["crop" + i], "seed" + i, 2]),
  [["stone", "wood"], "hoe", 1],
  [["wood", "wood", "stone"], "buckler", 1],
  [["gel", "crop1"], "red", 1],
  [["gel", "crop0"], "blue", 1],
  [["stone", "stone", "wood"], "blade", 1],
  [["shard", "gel"], "ward", 1],
  [["crop3", "crop4"], "tea", 1],
  [["shard", "shard", "stone", "wood"], "star", 1]
];
var starter = [["seed0", 10], ["hoe", 1], ["blade", 1], ["red", 3], ["blue", 2], ["wood", 8], ["stone", 6], ["tea", 1], ["ward", 1], ["cap", 1], ["buckler", 1], ["shard", 3], ["pick", 1], ["torch", 2]];
var barDefault = ["slash", "fire", "water", "lightning", "wind", "earth"];
item("pick", "Cu\u1ED1c chim g\u1ED7", "pick", "tool", 1, 0, 20, "\u0110\xE0o \u0111\xE1, than v\xE0 \u0111\u1ED3ng.", { durability: 60, stats: { mining: 2 } });
item("ironPick", "Cu\u1ED1c chim s\u1EAFt", "ironPick", "tool", 1, 2, 95, "\u0110\xE0o \u0111\u01B0\u1EE3c t\u1EA5t c\u1EA3 c\xE1c m\u1EA1ch qu\u1EB7ng.", { durability: 150, stats: { mining: 5 } });
item("torch", "\u0110u\u1ED1c", "torch", "light", 64, 0, 8, "C\u1EA7m tay ph\u1EE5 \u0111\u1EC3 soi s\xE1ng ho\u1EB7c d\xF9ng \u0111\u1EC3 th\u1EAFp 3 ph\xFAt.", { buff: "light" });
var veins = [
  ["stone", "\u0110\xE1", 1, 4, 3, "#9f9f9d"],
  ["coal", "Than", 1, 5, 6, "#36333e"],
  ["copper", "\u0110\u1ED3ng", 2, 6, 10, "#f28345"],
  ["iron", "S\u1EAFt", 3, 9, 16, "#cae1ef"],
  ["goldOre", "V\xE0ng", 4, 12, 25, "#ffd94d"],
  ["shard", "Tinh th\u1EC3", 5, 16, 32, "#51ffff"]
];
for (const [id, name, , , sale] of veins) if (!items[id]) item(id, "Qu\u1EB7ng " + name.toLowerCase(), id, "ore", 64, 1, 0, "Kho\xE1ng s\u1EA3n Hang \u0110\xE1.", { sale });
for (const [id, n] of [["wisdom", 1], ["codex", 3]]) item(id, "S\xE1ch \u0111i\u1EC3m k\u1EF9 n\u0103ng +" + n, id, "pointBook", 16, n === 1 ? 2 : 4, 0, "Nh\u1EADn " + n + " \u0111i\u1EC3m k\u1EF9 n\u0103ng.", { grant: n, sale: 40 * n });
for (const [id, skill] of [["pyro", "fire"], ["tide", "water"], ["storm", "wind"]]) item(id, "B\xED k\xEDp " + activeDefs[skill][0], id, "skillBook", 16, 3, 0, "H\u1ECDc ho\u1EB7c n\xE2ng 1 c\u1EA5p chi\xEAu.", { skill, sale: 50 });
item("roots", "B\xED k\xEDp Nh\u1EF1a s\u1ED1ng", "wisdom", "skillBook", 16, 3, 0, "M\u1EDF ho\u1EB7c n\xE2ng Nh\u1EF1a s\u1ED1ng, b\u1ECF qua \u0111i\u1EC1u ki\u1EC7n h\u1ECDc.", { skill: "vitality", sale: 55 });
recipes.push([["stone", "wood", "wood"], "pick", 1], [["wood", "coal"], "torch", 4], [["wood", "iron", "iron"], "ironPick", 1], [["copper", "goldOre"], "shard", 2]);
var bossTrail = [
  ["green", "Slime \u0111\u1ED3ng", 1, -1.25, -3.75],
  ["fire", "Slime l\u1EEDa", 2, 1.4, -5.35],
  ["ice", "Slime b\u0103ng", 3, -0.35, -9],
  ["sky", "Ho\xE0ng t\u1EED Slime", 4, 0.72, -11.95],
  ["king", "Vua Slime", 5, 0.25, -14.55]
];
var monsters = {
  meadow: { type: "green", name: "Slime c\u1ECF", lv: 2, hp: 32, atk: 10, speed: 1.7, respawn: 42, loot: [["wood", 0.55], ["blade", 0.06], ["wisdom", 0.04]] },
  cellar: { type: "ice", name: "B\xF3ng \u0111\xEAm", lv: 3, hp: 45, atk: 13, speed: 1.9, respawn: 55, loot: [["coal", 0.75], ["red", 0.25], ["tide", 0.08]] },
  bat: { type: "green", name: "D\u01A1i m\u1ECF", lv: 4, hp: 42, atk: 14, speed: 2.7, respawn: 50, loot: [["iron", 0.54], ["boots", 0.08], ["storm", 0.1]] },
  rock: { type: "fire", name: "Th\u1EA1ch v\u1EC7", lv: 5, hp: 75, atk: 17, speed: 1.5, respawn: 70, loot: [["iron", 0.85], ["ironPick", 0.1], ["pyro", 0.08]] },
  guardian: { type: "king", name: "Vua th\u1EA1ch anh", lv: 7, hp: 156, atk: 22, speed: 1.62, respawn: 145, loot: [["goldOre", 1], ["codex", 0.5], ["star", 0.12], ["coat", 0.32]] }
};
var treasures = {
  wood: [18, "wood", "torch", "wisdom"],
  iron: [38, "iron", "ironPick", "tide"],
  ancient: [85, "goldOre", "codex", "storm", "star"],
  shelf: [0, "pyro", "wisdom", "roots"]
};
var errands = [["cellar", "M\u1EDF r\u01B0\u01A1ng \u1EDF t\u1EA7ng h\u1EA7m", 1, 18], ["read", "H\u1ECDc t\u1EEB b\xED k\xEDp", 1, 20], ["iron", "Khai th\xE1c qu\u1EB7ng s\u1EAFt", 5, 60], ["peak", "Leo l\xEAn \u0111\u1ED3i Ba V\xEC", 1, 25]];

// pack.mjs
var CUR = 45;
var indices = (n) => Array.from({ length: n }, (_, i) => i);
var main = indices(36);
var gear = [36, 37, 38, 39, 40];
var grid = [41, 42, 43, 44];
var stack = (id, count2 = 1) => ({ id, count: count2, hp: items[id].durability, plus: 0 });
var same = (a, b) => !!a && !!b && a.id === b.id && a.hp === b.hp && a.plus === b.plus;
var count = (s, id) => main.reduce((n, i) => n + (s.bag.slots[i]?.id === id ? s.bag.slots[i].count : 0), 0);
function validBag(b) {
  const int = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  return b && int(b.selected, 8) && Array.isArray(b.slots) && b.slots.length === 46 && b.slots.every((v, i) => {
    if (v === null) return true;
    if (!Object.hasOwn(items, v?.id)) return false;
    const def = items[v.id];
    return int(v.count, def.max) && v.count > 0 && int(v.hp, def.durability) && (!def.durability || v.hp > 0) && int(v.plus, def.durability ? 5 : 0) && (!gear.includes(i) || i === 40 || def.slot === i);
  }) && Array.isArray(b.bar) && b.bar.length === 6 && b.bar.every((k) => Object.hasOwn(activeDefs, k)) && int(b.potential, 1e6) && int(b.rev, 1e12) && [b.buffs, b.alloc, b.passive, b.reserve].every((v) => v && typeof v === "object" && !Array.isArray(v)) && Object.entries(b.buffs).every(([k, v]) => Object.hasOwn(rules.status, k) && Number.isFinite(v)) && Object.entries(b.alloc).every(([k, v]) => Object.hasOwn(rules.increments, k) && int(v, 1e4)) && Object.entries(b.passive).every(([k, v]) => Object.hasOwn(passiveDefs, k) && int(v, 3)) && Object.entries(b.reserve || {}).every(([k, v]) => Object.hasOwn(items, k) && int(v, 1e9));
}
function insert(s, obj, where = main) {
  const slots = s.bag.slots;
  let n = obj.count;
  for (const empty of [false, true]) for (const i of where) {
    if (!n) return 0;
    const t = slots[i];
    if (empty ? t : !same(t, obj)) continue;
    const amount = Math.min(n, items[obj.id].max - (t?.count || 0));
    if (amount) {
      slots[i] = { ...obj, count: (t?.count || 0) + amount };
      n -= amount;
    }
  }
  return n;
}
function take(s, id, n) {
  if (count(s, id) < n) return false;
  for (const i of main) {
    const o = s.bag.slots[i];
    if (o?.id !== id) continue;
    const d = Math.min(n, o.count);
    n -= d;
    o.count -= d;
    if (!o.count) s.bag.slots[i] = null;
    if (!n) break;
  }
  return true;
}
function recalc(s) {
  const p = s.p, b = s.bag, base2 = { ...rules.base };
  for (const [k, v] of Object.entries(rules.perLevel)) base2[k] += v * (s.lv - 1);
  const bonus = {};
  const add2 = (k, v) => bonus[k] = (bonus[k] || 0) + v;
  for (const [k, v] of Object.entries(rules.increments)) base2[k] += v * (b.alloc[k] || 0);
  for (const k in passiveDefs) for (const [a, v] of Object.entries(passiveDefs[k].bonus)) add2(a, v * (b.passive[k] || 0));
  for (const i of [...gear, b.selected]) {
    const o = b.slots[i];
    if (!o) continue;
    const def = items[o.id];
    if (def.level > s.lv || i < 9 && def.category === "armor" || i === 40 && def.category !== "shield") continue;
    for (const [k, v] of Object.entries(def.stats)) add2(k, Math.ceil(v * (1 + rules.enhanceStep * o.plus)));
  }
  if (b.buffs.sprint > 0) add2("speed", 25);
  b.base = base2;
  b.bonus = bonus;
  for (const k in base2) p[k] = base2[k] + (bonus[k] || 0);
  p.crit = Math.min(90, p.crit);
  p.hp = Math.min(p.maxHp, p.hp);
  p.mp = Math.min(p.maxMp, p.mp);
}
function changed(s) {
  const b = s.bag;
  for (let i = 0; i < 6; i++) s.land.seeds[i] = count(s, "seed" + i);
  s.gel = count(s, "gel");
  recalc(s);
  b.rev++;
  s.signal?.("bag");
}
function initBag(s, old) {
  if (!old) {
    s.bag = { slots: Array(46).fill(null), selected: 0, alloc: {}, passive: {}, potential: (s.lv - 1) * rules.potential, bar: [...barDefault], reserve: {}, buffs: {}, rev: 0 };
    const add2 = (id, n) => {
      const left = insert(s, stack(id, n));
      if (left) s.bag.reserve[id] = left;
    };
    for (const [id, n] of starter) add2(id, id === "seed0" ? Math.min(64, s.land.seeds[0]) : n);
    s.land.seeds.forEach((n, i) => add2("seed" + i, i ? n : Math.max(0, n - 64)));
    add2("gel", s.gel);
  } else s.bag = old;
  changed(s);
}
function canPlace(s, i, o) {
  if (!o) return true;
  if (!Number.isInteger(i) || i < 0) return false;
  if (i < 36 || i >= 41 && i <= 45) return true;
  if (!gear.includes(i)) return false;
  const d = items[o.id];
  return d.level <= s.lv && (i === 40 ? d.category !== "armor" : d.slot === i);
}
function exchange(s, i, j) {
  const a = s.bag.slots;
  if (!canPlace(s, i, a[j]) || !canPlace(s, j, a[i])) return false;
  [a[i], a[j]] = [a[j], a[i]];
  changed(s);
  return true;
}
function move(s, i, one = false) {
  const a = s.bag.slots, o = a[i], c = a[CUR];
  if (i === CUR || i < 0 || i >= CUR) return;
  if (!c && o && one) {
    const n = Math.ceil(o.count / 2);
    a[CUR] = { ...o, count: n };
    if (!(o.count -= n)) a[i] = null;
  } else if (c && (!o || same(c, o) && items[c.id].max > 1)) {
    if (!canPlace(s, i, c)) return false;
    const n = Math.min(one ? 1 : c.count, items[c.id].max - (o?.count || 0));
    a[i] = { ...c, count: n + (o?.count || 0) };
    if (!(c.count -= n)) a[CUR] = null;
  } else return exchange(s, i, CUR);
  changed(s);
  return true;
}
function distribute(s, ids, one) {
  const a = s.bag.slots, c = a[CUR];
  if (!c) return;
  const list = [...new Set(ids)].filter((i) => i >= 0 && i < CUR && canPlace(s, i, c) && (!a[i] || same(c, a[i]) && a[i].count < items[c.id].max));
  if (!list.length) return;
  const each = one ? 1 : Math.max(1, Math.floor(c.count / list.length));
  for (const i of list) {
    const n = Math.min(each, c.count, items[c.id].max - (a[i]?.count || 0));
    if (!n) break;
    a[i] = { ...c, count: (a[i]?.count || 0) + n };
    c.count -= n;
  }
  if (!c.count) a[CUR] = null;
  changed(s);
}
function quick(s, i) {
  const a = s.bag.slots, o = a[i];
  if (!o) return;
  const d = items[o.id], slot = d.slot ?? (d.category === "shield" ? 40 : null);
  if (i < 36 && slot != null && !a[slot] && canPlace(s, slot, o)) return exchange(s, i, slot);
  const n = insert(s, o, i < 9 ? main.slice(9) : i < 36 ? main.slice(0, 9) : main);
  a[i] = n ? { ...o, count: n } : null;
  changed(s);
}
function output(s) {
  const keys2 = grid.map((i) => s.bag.slots[i]?.id).filter(Boolean).sort().join("+");
  const recipe = recipes.find(([ids]) => [...ids].sort().join("+") === keys2);
  return recipe ? stack(recipe[1], recipe[2]) : null;
}
function craft(s) {
  const o = output(s), a = s.bag.slots;
  if (!o) return "Ch\u01B0a \u0111\xFAng c\xF4ng th\u1EE9c";
  const before = a.slice();
  if (insert(s, o)) {
    s.bag.slots = before;
    return "C\u1EA7n th\xEAm \xF4 tr\u1ED1ng";
  }
  for (const i of grid) if (a[i] && !--a[i].count) a[i] = null;
  changed(s);
  return "\u0110\xE3 ch\u1EBF t\u1EA1o " + items[o.id].name;
}
function enhance(s, i) {
  const o = s.bag.slots[i], cost = o && rules.upgrade[o.plus];
  if (!o?.hp || !cost) return "Kh\xF4ng th\u1EC3 c\u01B0\u1EDDng h\xF3a";
  if (s.land.gold < cost[0] || !(take(s, "shard", cost[1]) || take(s, "iron", cost[1]))) return "Thi\u1EBFu v\xE0ng, tinh th\u1EC3 ho\u1EB7c s\u1EAFt";
  s.land.gold -= cost[0];
  o.plus++;
  o.hp = items[o.id].durability;
  changed(s);
  return "C\u01B0\u1EDDng h\xF3a th\xE0nh c\xF4ng \xB7 +" + o.plus;
}
function wear(s, i) {
  const o = s.bag?.slots[i];
  if (!o?.hp || items[o.id].level > s.lv) return;
  if (!--o.hp) {
    s.bag.slots[i] = null;
    s.signal?.("break", items[o.id].name);
  }
  changed(s);
}
function use(s, i) {
  const a = s.bag.slots, o = a[i];
  if (!o) return "\xD4 tr\u1ED1ng";
  const d = items[o.id], p = s.p;
  if (d.level > s.lv) return "C\u1EA7n c\u1EA5p " + d.level;
  if (gear.includes(i)) {
    quick(s, i);
    return a[i] ? "T\xFAi \u0111\xE3 \u0111\u1EA7y" : "\u0110\xE3 th\xE1o";
  }
  if (d.slot != null || d.category === "shield") {
    exchange(s, i, d.slot ?? 40);
    return "\u0110\xE3 trang b\u1ECB " + d.name;
  }
  if (d.grant || d.skill) {
    if (d.grant) s.points += d.grant;
    else {
      const passive = !!passiveDefs[d.skill], ranks = passive ? s.bag.passive : s.skills, rank = ranks[d.skill] || 0;
      if (rank >= (passive ? 3 : rules.skillCap)) return "K\u1EF9 n\u0103ng \u0111\xE3 \u0111\u1EA1t c\u1EA5p t\u1ED1i \u0111a";
      ranks[d.skill] = rank + 1;
      if (s.explore) s.explore.read++;
    }
    if (!--o.count) a[i] = null;
    changed(s);
    s.signal?.("learn", d.name);
    return "\u0110\xE3 d\xF9ng " + d.name;
  }
  if (d.category === "consumable" || d.category === "light") {
    if (d.heal) {
      if (p.hp >= p.maxHp && !s.bag.buffs.poison) return "\u0110\xE3 \u0111\u1EA7y HP";
      p.hp = Math.min(p.maxHp, p.hp + d.heal);
      delete s.bag.buffs.poison;
    }
    if (d.mana) {
      if (p.mp >= p.maxMp) return "\u0110\xE3 \u0111\u1EA7y MP";
      p.mp = Math.min(p.maxMp, p.mp + d.mana);
    }
    if (d.buff) s.bag.buffs[d.buff] = rules.status[d.buff][2];
    if (!--o.count) a[i] = null;
    changed(s);
    return "\u0110\xE3 d\xF9ng " + d.name;
  }
  if (i >= 9) exchange(s, i, s.bag.selected);
  else s.bag.selected = i;
  if (d.category === "seed") s.land.seed = d.k;
  changed(s);
  return d.name;
}
function markDrop(s, o, at2 = s.p, delay = 0.5) {
  if (!o.count) return;
  const old = s.drops.find((g) => g.item && same(g.item, o) && Math.hypot(g.x - at2.x, g.z - at2.z) < 1.6 && g.item.count + o.count <= items[o.id].max);
  if (old) {
    old.item.count += o.count;
    old.wait = delay;
    return;
  }
  s.drops.push({ x: at2.x, z: at2.z, item: { ...o }, wait: delay });
}
function discard(s, i, all2 = false) {
  const a = s.bag.slots, o = a[i];
  if (!o) return;
  const n = all2 ? o.count : 1;
  markDrop(s, { ...o, count: n }, { x: s.p.x + 1.55 * s.p.dx, z: s.p.z + 1.55 * s.p.dz });
  if (!(o.count -= n)) a[i] = null;
  changed(s);
}
function trade(s, i, buy = false, all2 = false) {
  const a = s.bag.slots;
  if (buy) {
    const d = items[i];
    if (!d?.price || s.land.gold < d.price) return "Kh\xF4ng \u0111\u1EE7 v\xE0ng";
    if (insert(s, stack(i))) return "T\xFAi \u0111\xE3 \u0111\u1EA7y";
    s.land.gold -= d.price;
    changed(s);
    return "\u0110\xE3 mua " + d.name;
  }
  const o = a[i];
  if (!o || i >= 36) return "Ch\u1ECDn v\u1EADt ph\u1EA9m trong t\xFAi";
  const n = all2 ? o.count : 1, price = items[o.id].sale * n;
  s.land.gold += price;
  if (!(o.count -= n)) a[i] = null;
  changed(s);
  return "\u0110\xE3 b\xE1n \xB7 +" + price + " v\xE0ng";
}

// valley.mjs
var estates = [[-41, -49], [-50, 31], [47, -26], [-106, 32], [102, -65]];
var hub = [26, 8];
var rivers = [
  [[-8, -171], [3, -140], [5, -127], [-23, -104], [-19, -97], [5, -89], [36, -84], [60, -73], [68, -59], [61, -44], [44, -36], [17, -29], [-12, -27], [-36, -26], [-54, -23], [-65, -13], [-67, -2], [-62, 9], [-49, 17], [-29, 24], [-10, 27], [20, 28], [42, 26], [65, 30], [86, 42], [96, 57], [92, 78], [75, 105], [49, 125], [38, 163]],
  [[42, 26], [55, 17], [62, -6], [66, -14], [80, -23], [117, -25], [145, -31], [180, -34]]
];
var ponds = [[-86, 21, 10, 5], [-88, 113, 14, 6], [-66, 104, 7, 4], [-43, 119, 9, 5]];
var forts = [[-103, -33], [14, -67], [0, 0], [106, -11], [32, 64]];
var stops = {
  market: hub,
  common: [0, 9],
  west: [-28, 7],
  ferry: [-36, -7],
  south: [-29, 42],
  ford: [-36, -32],
  east: [48, -6],
  eastbank: [77, -6],
  north: [12, -58],
  creek: [-100, -23],
  delta: [105, 2],
  grove: [31, 74],
  lake: [-85, 32],
  marsh: [-60, 98],
  cave: [103, -89],
  pass: [75, -39],
  ridge: [-87, -75],
  sluice: [-50, 48],
  willow: [-106, 49],
  plains: [-22, 70],
  ...Object.fromEntries(estates.map(([x, z], i) => ["home" + i, [x, z + 17]]))
};
var roads = [];
function join(a, b, ...via) {
  roads.push({ a, b, line: [stops[a], ...via, stops[b]] });
}
join("market", "common", [17, 11], [8, 10]);
join("common", "west", [-12, 13]);
join("west", "ferry", [-36, 2]);
join("ferry", "ford", [-36, -15], [-36, -32]);
join("ford", "home0", [-38, -32]);
join("home0", "creek", [-59, -30], [-74, -23], [-86, -20]);
join("creek", "ridge", [-85, -22], [-81, -48], [-92, -60]);
join("home0", "north", [-24, -42], [-6, -51]);
join("west", "south", [-29, 14], [-29, 35]);
join("south", "sluice", [-39, 46]);
join("sluice", "lake", [-64, 42], [-77, 34]);
join("lake", "willow", [-97, 37]);
join("willow", "marsh", [-93, 59], [-82, 81]);
join("south", "plains", [-20, 51]);
join("plains", "marsh", [-43, 83]);
join("plains", "grove", [1, 72], [18, 78]);
join("market", "east", [38, 6], [44, 1]);
join("east", "eastbank", [54, -6], [70, -6]);
join("eastbank", "delta", [90, -3]);
join("east", "pass", [58, -20], [68, -27]);
join("pass", "cave", [85, -54], [85, -72], [91, -83]);
join("pass", "home4", [88, -45]);
join("north", "pass", [37, -60], [55, -57], [77, -57]);
join("willow", "home3");
join("sluice", "home1");
join("home2", "east");
for (let i = 0; i < 5; i++) {
  const [x, z] = estates[i];
  stops["door" + i] = [x, z + 2.65];
  join("door" + i, "home" + i);
}
var bridges = [[-36, -26, 0, 15], [-29, 24, 0, 18], [62, -6, 1, 16], [68, -57, 1, 18]];
var onBridge = (x, z) => bridges.some(([a, b, side, l]) => Math.abs(x - a) < (side ? l / 2 : 2.22) && Math.abs(z - b) < (side ? 2.22 : l / 2));
function distance(x, z, line) {
  let d = Infinity;
  for (let i = 1; i < line.length; i++) {
    const [a, b] = line[i - 1], dx = line[i][0] - a, dz = line[i][1] - b;
    const t = Math.min(1, Math.max(0, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)));
    d = Math.min(d, (x - a - dx * t) ** 2 + (z - b - dz * t) ** 2);
  }
  return Math.sqrt(d);
}
function wet(x, z) {
  if (onBridge(x, z)) return false;
  return rivers.some((line, i) => distance(x, z, line) < (i ? 3.55 : 5.3)) || ponds.some(([a, b, w, h]) => ((x - a) / w) ** 2 + ((z - b) / h) ** 2 < 1);
}
var roadDist = (x, z) => Math.min(...roads.map((r2) => distance(x, z, r2.line)));
var portals = [...estates.map(([x, z]) => [x - 7.35, z + 0.78]), [-7.35, 1], [35, 3], [96, -93], [110, -93], ...forts.filter((_, i) => i !== 2).flatMap(([x, z]) => [[x - 10, z + 4], [x + 10, z + 4]])];
var towerAt = (p) => portals.findIndex(([x, z]) => Math.abs(p.x - x) < 1.28 && p.z - z > 1.68 && p.z - z < 3.49 && p.y < 0.55);
var portalStops = Object.fromEntries(portals.map(([x, z], i) => ["tower" + i, [x, z + 2.76]]));
var destinations = {
  ...Object.fromEntries(estates.map(([x, z], i) => ["yard" + i, [x, z + 7]])),
  market: hub,
  marsh: [-60, 89],
  cave: [104, -77],
  ridge: stops.ridge,
  north: stops.north,
  lake: stops.lake,
  delta: stops.delta,
  grove: stops.grove,
  creek: stops.creek
};

// weather.mjs
var HALF_DAY = 10 * 6e4;
var DAY = 2 * HALF_DAY;
var WEATHER_SPAN = 15e4;
var TWILIGHT = 25e3;
var WEATHER = {
  clear: { label: "N\u1EAFng nh\u1EB9", growth: 1.1, wet: false, hint: "C\xE2y l\u1EDBn nhanh h\u01A1n 10%." },
  rain: { label: "M\u01B0a", growth: 1.25, wet: true, hint: "T\u1EF1 t\u01B0\u1EDBi v\xE0 t\u0103ng 25% t\u1ED1c \u0111\u1ED9 l\u1EDBn." },
  storm: { label: "D\xF4ng b\xE3o", growth: 0.55, wet: true, hint: "T\u1EF1 t\u01B0\u1EDBi nh\u01B0ng gi\u1EA3m 45% t\u1ED1c \u0111\u1ED9 l\u1EDBn." },
  dry: { label: "Kh\xF4 h\u1EA1n", growth: 0.4, wet: false, hint: "Gi\u1EA3m 60% t\u1ED1c \u0111\u1ED9 l\u1EDBn." }
};
function createEnvironment(now = Date.now()) {
  return { dawn: now, weatherStart: now, seed: Math.floor(Math.random() * 4294967296) };
}
function weatherAtSlot(env, slot) {
  if (slot === 0) return "clear";
  let number = Math.imul(slot + 1 ^ env.seed, 73244475);
  number = Math.imul(number ^ number >>> 16, 73244475);
  const roll = ((number ^ number >>> 16) >>> 0) % 100;
  if (roll < 16) return "storm";
  if (roll < 45 || slot % 4 === 2) return "rain";
  if (roll < 72) return "dry";
  return "clear";
}
function weatherIndex(env, now) {
  return Math.max(0, Math.floor((now - env.weatherStart) / WEATHER_SPAN));
}
function environmentAt(env, now) {
  const elapsed = Math.max(0, now - env.dawn);
  const cycle = elapsed % DAY;
  const night = cycle >= HALF_DAY;
  const untilDawn = DAY - cycle;
  const seconds = Math.floor(cycle % HALF_DAY / 1e3);
  const clock = (360 + Math.floor(cycle * 1440 / DAY)) % 1440;
  const clockText = [Math.floor(clock / 60), clock % 60].map((value) => String(value).padStart(2, "0")).join(":");
  const darkness = cycle < HALF_DAY - TWILIGHT ? 0 : cycle < HALF_DAY + TWILIGHT ? (cycle - HALF_DAY + TWILIGHT) / (2 * TWILIGHT) : Math.min(1, untilDawn / TWILIGHT);
  return {
    night,
    day: 1 + Math.floor(elapsed / DAY),
    clockText,
    progress: seconds / (HALF_DAY / 1e3),
    darkness,
    untilDawn,
    weather: weatherAtSlot(env, weatherIndex(env, now))
  };
}
function advanceToMorning(env, now) {
  const { night, untilDawn } = environmentAt(env, now);
  if (!night) return false;
  env.dawn -= untilDawn;
  return true;
}

// land.mjs
var crops = rules.crops;
var zones = [
  ["\u0110\u1ED3ng c\u1ECF S\xF4ng Lam", 0, 7, "Th\xE1p canh, nh\xE0 kho v\xE0 b\xE3i b\xF2"],
  ["R\u1EEBng \u0110om \u0110\xF3m", -33, -3, "\u0110om \u0111\xF3m v\xE0 h\u1ED3 n\u01B0\u1EDBc gi\u1EEFa r\u1EEBng"],
  ["\u0110\u1ED3ng Hoa B\xEAn Su\u1ED1i", 39, -3, "C\u1EA7u g\u1ED7, hoa d\u1EA1i v\xE0 b\u1EDD \u0111\xF4ng"],
  ["\u0110\u1ED3i C\u1ED5 T\xEDch", 0, -31, "V\xF2ng \u0111\xE1 v\xE0 pha l\xEA tr\xEAn \u0111\u1ED3i"],
  ["Thung l\u0169ng S\xF4ng Lam", 0, 49, "N\u0103m c\u0103n nh\xE0 d\u1ECDc \u0111\u01B0\u1EDDng l\xE0ng"],
  ["Khu Ru\u1ED9ng Ri\xEAng", 0, 45, "N\u0103m ru\u1ED9ng c\xF3 64 \xF4 m\u1ED7i ru\u1ED9ng"]
];
var waves = [5, 8, 12, 18, 25, 32, 40, 50, 65, 80];
var beds = estates.flatMap(([x]) => [x - 6.25, x + 6.25]);
var rowZ = (slot) => estates[slot >> 1][1] + 9.6;
var spot = (index, id) => ({ x: beds[index] + (id % 8 - 3.5) * 1.25, z: rowZ(index) + (Math.floor(id / 8) - 3.5) * 1.25 });
var field = () => Object.fromEntries(Array.from({ length: 8 }, (_, j) => [j, { k: 0, g: 1, wet: true, boost: false, hp: 26 }]));
var range = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function zone(x, z) {
  if (z > 12) return 4;
  if (z < -19) return 3;
  if (x < -15) return 1;
  if (x > 15) return 2;
  return 0;
}
function bounds(x, z) {
  return Math.abs(x) <= 161 && Math.abs(z) <= 138 && !wet(x, z);
}
function makeLand() {
  const fields = beds.map((_, i) => i % 2 ? Object.fromEntries(Array.from({ length: 8 }, (_2, j) => [j + 56, { k: 2, g: 1, wet: true, boost: false, hp: 26 }])) : field());
  return { gold: 100, seeds: [10, 3, 2, 2, 3, 3], rare: 0, harvest: 0, wet: 0, planted: 0, slot: 0, fields, seed: 0, env: createEnvironment(0), clock: 0, seen: [0], wave: 0, raid: null, chests: [], defended: 0 };
}
var climate = (s) => environmentAt(s.land.env, s.land.clock);
var home = (s) => range(s.p, { x: estates[s.land.slot][0] + 7.65, z: estates[s.land.slot][1] + 3.35 }) < 2.25;
function sleep(s) {
  if (!home(s) || s.land.raid) return false;
  return advanceToMorning(s.land.env, s.land.clock);
}
function shop(s, k) {
  const l = s.land;
  if (s.bag) return trade(s, "seed" + k, true).startsWith("\u0110\xE3");
  if (!crops[k] || l.gold < crops[k][3]) return false;
  l.seeds[k]++;
  l.gold -= crops[k][3];
  return true;
}
function care(s, id, tool, slot = 2 * s.land.slot) {
  const l = s.land, f = l.fields[slot], k = l.seed;
  if (!f || !Number.isInteger(slot) || slot >> 1 !== l.slot) return "\u0110\xE2y l\xE0 ru\u1ED9ng c\u1EE7a ng\u01B0\u1EDDi kh\xE1c";
  const c = f[id];
  if (!Number.isInteger(id) || id < 0 || id >= 64 || range(s.p, spot(slot, id)) > 15.5) return "\u0110\u1EBFn g\u1EA7n \xF4 \u0111\u1EA5t h\u01A1n";
  if (tool === "seed") {
    if (c) return "\xD4 \u0111\xE3 c\xF3 c\xE2y";
    if (l.seeds[k] < 1) return "H\u1EBFt h\u1EA1t \xB7 M\u1EDF ch\u1EE3 h\u1EA1t gi\u1ED1ng";
    if (s.bag) {
      take(s, "seed" + k, 1);
      changed(s);
    } else l.seeds[k]--;
    l.planted++;
    f[id] = { k, g: 0, wet: WEATHER[climate(s).weather].wet, boost: false, hp: 26 };
  } else {
    if (!c) return "\xD4 tr\u1ED1ng \xB7 Gieo h\u1EA1t tr\u01B0\u1EDBc";
    if (tool === "harvest") {
      if (c.g < 1) return "\u0110ang l\u1EDBn \xB7 " + Math.floor(c.g * 100) + "%";
      if (c.boost) s.crop.bonusHarvests++;
      const rates = rules.produce, rare = Math.random() < (c.boost ? rates.boostRare : rates.rare);
      if (rare) l.rare++;
      if (s.bag) {
        const held = s.bag.slots[s.bag.selected], pos = spot(slot, id), tool2 = held?.id === "hoe";
        const n = 1 + Number(Math.random() < (c.boost ? rates.boostBonus : rates.bonus) + (tool2 ? items.hoe.harvest : 0));
        const award = (id2, qty) => markDrop(s, stack(id2, insert(s, stack(id2, qty))), pos);
        award("crop" + c.k, n);
        if (rare) award("shard", 1);
        if (Math.random() < rates.seed) award("seed" + c.k, 1);
        if (tool2) wear(s, s.bag.selected);
        s.signal?.("harvest", { ...pos, id: "crop" + c.k, n, rare });
        changed(s);
      } else {
        l.gold += crops[c.k][2];
        l.seeds[c.k]++;
      }
      l.harvest++;
      delete f[id];
    } else if (c.g === 1) return "C\xE2y \u0111\xE3 ch\xEDn \xB7 H\xE3y thu ho\u1EA1ch";
    else if (tool === "irrigate") {
      if (c.wet) return "\xD4 \u0111\xE3 \u1EA9m";
      c.wet = true;
      l.wet++;
    } else if (tool === "boost") {
      if (c.boost) return "\u0110\xE3 b\xF3n nh\u1EDBt";
      if (!s.gel) return "H\u1EA1 Slime r\u1ED3i nh\u1EB7t nh\u1EDBt";
      c.boost = true;
      if (s.bag) {
        take(s, "gel", 1);
        changed(s);
      } else s.gel--;
    } else return "Ch\u1ECDn c\xF4ng c\u1EE5";
  }
  s.workPose = { name: tool, left: 0.37 };
  return "";
}
function wetArea(s, radius = 4.8) {
  const l = s.land;
  for (const slot of [2 * l.slot, 2 * l.slot + 1]) for (const [id, c] of Object.entries(l.fields[slot])) if (!c.wet && range(spot(slot, +id), s.p) < radius) {
    c.wet = true;
    l.wet++;
  }
}
function grow(s, dt) {
  const l = s.land;
  l.clock += dt * 1e3;
  if (s.workPose && (s.workPose.left -= dt) <= 0) s.workPose = null;
  const w = WEATHER[climate(s).weather];
  for (const f of l.fields.slice(l.slot * 2, l.slot * 2 + 2)) for (const c of Object.values(f)) {
    if (c.g >= 1) continue;
    if (w.wet && !c.wet) {
      c.wet = true;
      l.wet++;
    }
    c.g = Math.min(1, c.g + dt * w.growth * (c.wet ? 1 : 0.46) * (c.boost ? 2 : 1) / crops[c.k][1]);
  }
  if (home(s)) {
    s.p.hp = Math.min(s.p.maxHp, s.p.hp + 28 * dt);
    s.p.mp = Math.min(s.p.maxMp, s.p.mp + 19 * dt);
  }
  const region = zone(s.p.x, s.p.z);
  if (!l.seen.includes(region)) {
    l.seen.push(region);
    l.gold += 5;
  }
}
function teleport(s, x, z) {
  Object.assign(s.p, { x, z, y: 0, vy: 0 });
  for (const o of [s.cat, s.cam]) Object.assign(o, { x, z, vx: 0, vz: 0 });
  s.disc = s.flame = s.blast = null;
  s.effects = [];
  return true;
}
function travel(s, i) {
  if (!Number.isInteger(i) || i < 0 || i > 9 || s.land.raid || i === 3 && !s.win || s.p.cool > 0 || s.enemies.some((e) => e.hp && range(e, s.p) < 3.3)) return false;
  if (i === 9) return teleport(s, 26 + (s.land.slot - 2) * 1.64, 8);
  if (i >= 4) {
    const [x, z] = estates[i - 4];
    return teleport(s, x, z + 7);
  }
  return teleport(s, zones[i][1], zones[i][2]);
}
function summon(s) {
  const l = s.land, [x, z] = estates[l.slot];
  if (l.raid || l.wave >= 10 || range(s.p, { x, z: z + 8 }) > 12) return false;
  l.wave++;
  l.raid = { timer: 15, count: 0, list: [], lost: 0, owner: l.slot };
  return true;
}
function defense(s, dt) {
  const l = s.land, a = l.raid;
  if (!a) return;
  a.timer -= dt;
  a.list = a.list.filter((e) => e.hp > 0);
  const target = waves[l.wave - 1];
  if (a.count >= target && !a.list.length) {
    l.gold += 25 * l.wave;
    l.defended++;
    l.raid = null;
    return true;
  }
  if (a.timer <= 0 && a.count < target && a.list.length < 12) {
    const i = a.count++, boss = i === 0 && l.wave % 5 === 0;
    const type = boss ? l.wave === 10 ? "king" : "sky" : ["green", "fire", "ice"][i % 3];
    const x = estates[l.slot][0] + (i % 2 ? 6 : -6) + i * 3.3 % 5 - 2, z = estates[l.slot][1] + 16;
    const hp = boss ? l.wave === 10 ? 260 : 100 : 17 + 3 * l.wave;
    a.list.push({ id: 5 + l.slot * 100 + i, owner: l.slot, type, name: boss ? "Th\u1EE7 l\u0129nh" : "Slime", level: l.wave, x, z, home: { x, z }, hp, maxHp: hp, atk: 9 + l.wave * 2, def: l.wave, speed: 1.12 + l.wave * 0.075, range: boss ? 2 : 1.12, cool: 0, wind: 0, hit: 0, raid: true, boss });
    a.timer = Math.max(0.57, 1.32 - l.wave * 0.065);
  }
  return false;
}
function raider(s, e, dt) {
  const l = s.land, owner = e.owner;
  let best = Infinity, t, slot, id;
  for (let i = owner * 2; i < owner * 2 + 2; i++) for (const j of Object.keys(l.fields[i])) {
    const c = spot(i, +j), d2 = range(e, c);
    if (d2 < best) {
      best = d2;
      t = c;
      slot = i;
      id = j;
    }
  }
  if (range(e, s.p) < 3.3 || !t && range(e, s.p) < 8) return false;
  e.wind = 0;
  t ??= { x: estates[owner][0], z: estates[owner][1] + 10 };
  const d = range(t, e);
  if (d > 0.84) {
    e.x += (t.x - e.x) / d * e.speed * dt;
    e.z += (t.z - e.z) / d * e.speed * dt;
  } else if (slot != null && !e.cool) {
    const f = l.fields[slot];
    f[id].hp -= e.boss ? 13 : 5;
    e.cool = 1.75;
    if (f[id].hp <= 0) {
      delete f[id];
      s.owners[owner].land.raid.lost++;
    }
  }
  return true;
}

// progression.mjs
var dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
var cap = rules.cap;
var skillCap = rules.skillCap;
var farm = { x: 3.28, z: 3.93 };
var need = (l) => rules.xp[l - 1];
var stats = (l) => Object.fromEntries(Object.entries(rules.base).map(([k, v]) => [k, v + (rules.perLevel[k] || 0) * (l - 1)]));
var skills = activeDefs;
function spell(s, key, rank = s.skills[key]) {
  const [, , , ratio, mp, time, range2] = skills[key], r2 = rank - 1;
  return { power: Math.round(s.p.atk * ratio * (1 + rules.powerStep * r2)), cost: Math.max(0, mp - r2), cd: +(time * (1 - rules.cooldownStep * r2) * 100 / s.p.haste).toFixed(2), range: range2 * (1 + r2 * rules.rangeStep) };
}
var damage = (power, armor) => Math.max(1, Math.round(power * 30 / (30 + armor)));
var roster = bossTrail;
function enemies(round) {
  return roster.map(([type, name, base2, x, z], id) => {
    const level = Math.min(24, base2 + 2 * round), boss = id === 4;
    const maxHp = Math.round((20 + 9 * (level - 1)) * (boss ? 2 : id === 3 ? 1.42 : 1));
    return { id, type, name, level, x, z, home: { x, z }, hp: maxHp, maxHp, atk: 11 + 4 * level + (boss ? 6 : 0), def: 2 * level, speed: 1.38 + 0.12 * base2, range: boss ? 2.5 : id === 3 ? 2.35 : 1.27, hit: 0, cool: 0.4, wind: 0 };
  });
}
var quests = [
  ["Vi\xEAn ng\u1ECDc th\u1EA5t l\u1EA1c", "B\xE1c gi\u1EEF kho \u0111\xE1nh r\u01A1i ng\u1ECDc tr\xEAn \u0111\u01B0\u1EDDng giao l\xFAa. Nh\u1EB7t m\u1ED9t vi\xEAn m\xE0u lam tr\xEAn l\u1ED1i \u0111i, ho\u1EB7c d\xF9ng Boomerang k\xE9o v\u1EC1.", "Nh\u1EB7t 1 ng\u1ECDc lam tr\xEAn \u0111\u01B0\u1EDDng", 12, 1, (s) => s.found > 0],
  ["B\xEAn kia h\xE0ng r\xE0o", "M\xE8o M\u1EF1c \u0111\xE3 \u0111\xE1nh h\u01A1i th\u1EA5y Slime. T\u1EDBi s\xE1t r\xE0o gi\u1EEFa th\xE1p v\xE0 kho, gi\u1EEF h\u01B0\u1EDBng b\u1EAFc r\u1ED3i nh\u1EA3y sang b\xE3i b\xF2.", "Sang \u0111\u1ED3ng c\u1ECF ph\xEDa b\u1EAFc", 16, 1, (s) => s.crossed],
  ["C\u1EE9u \u0111\xE0n b\xF2", "Hai Slime \u0111ang qu\u1EA5y \u0111\xE0n b\xF2. \u0110\u1EE9ng y\xEAn trong t\u1EA7m \u0111\u1EC3 t\u1EF1 ng\u1EAFm, d\xF9ng J v\xE0 K. B\u01B0\u1EDBc ra kh\u1ECFi v\xF2ng \u0111\u1ECF tr\u01B0\u1EDBc khi ch\xFAng \u0111\xE1nh.", "H\u1EA1 Slime \u0111\u1ED3ng v\xE0 Slime l\u1EEDa", 25, 2, (s) => s.kills >= 2],
  ["K\u1EBB gi\u1EEF khe r\u1EEBng", "Theo l\u1ED1i gi\u1EEFa hai \u0111o\u1EA1n r\xE0o ph\xEDa b\u1EAFc. H\u1EA1 Slime b\u0103ng r\u1ED3i thu nh\u1EDBt r\u01A1i b\u1EB1ng c\xE1ch t\u1EDBi g\u1EA7n ho\u1EB7c n\xE9m Boomerang.", "H\u1EA1 Slime b\u0103ng \u1EDF khe r\u1EEBng", 32, 3, (s) => s.kills >= 3],
  ["V\u01B0\u01A1ng mi\u1EC7n xanh", "Ho\xE0ng t\u1EED Slime xanh da tr\u1EDDi \u0111\u1ED9i v\u01B0\u01A1ng mi\u1EC7n canh l\u1ED1i v\xE0o r\u1EEBng. R\u1EDDi v\xF2ng \u0111\u1ECF tr\u01B0\u1EDBc khi n\xF3 gi\xE1ng \u0111\xF2n, r\u1ED3i ph\u1EA3n c\xF4ng b\u1EB1ng H\u1ECFa c\u1EA7u.", "H\u1EA1 Ho\xE0ng t\u1EED Slime xanh", 38, 4, (s) => s.kills >= 4],
  ["V\u01B0\u01A1ng mi\u1EC7n t\xEDm", "Vua Slime ch\u1EB7n l\u1ED1i ngu\u1ED3n n\u01B0\u1EDBc. Nh\u1EA3y ho\u1EB7c l\xF9i kh\u1ECFi v\xF9ng \u0111\u1ECF. Khi h\u1EA1 vua, \u0111i ti\u1EBFp l\xEAn ph\xEDa b\u1EAFc v\xE0o m\xE0n s\u01B0\u01A1ng.", "H\u1EA1 Vua Slime r\u1ED3i v\xE0o r\u1EEBng", 52, 5, (s) => s.win],
  ["M\xF9a v\xE0ng tr\u1EDF l\u1EA1i", "Tr\u1EDF v\u1EC1 lu\u1ED1ng c\xE2y s\xE1t h\xE0ng r\xE0o b\xEAn ph\u1EA3i l\u1ED1i v\xE0o \u0111\u1ED3ng c\u1ECF. B\xF3n nh\u1EDBt \u0111\u1EC3 c\xE2y l\u1EDBn nhanh r\u1ED3i thu ho\u1EA1ch. C\xF3 th\u1EC3 d\xF9ng Boomerang thu nh\u1EDBt tr\xEAn \u0111\u01B0\u1EDDng v\u1EC1.", "B\xF3n nh\u1EDBt v\xE0 thu ho\u1EA1ch c\u1EA1nh r\xE0o", 38, 4, (s) => s.crop.bonusHarvests > 0]
];
var medals = [
  ["D\u1EA5u ch\xE2n \u0111\u1EA7u ti\xEAn", "Qua r\xE0o b\u1EB1ng c\xFA nh\u1EA3y", 2, (s) => s.jumped],
  ["R\u1EE7ng r\u1EC9nh", "Nh\u1EB7t \u0111\u1EE7 b\u1ED1n vi\xEAn ng\u1ECDc tr\xEAn \u0111\u01B0\u1EDDng", 3, (s) => s.found >= 4],
  ["Ng\u01B0\u1EDDi ch\u0103n b\xF2", "H\u1EA1 hai Slime \u0111\u1EA7u ti\xEAn", 2, (s) => s.kills >= 2],
  ["\u0110\u01B0\u1EDDng v\u1EC1", "Thu v\u1EADt ph\u1EA9m b\u1EB1ng Boomerang", 2, (s) => s.remote],
  ["L\u1EEDa \u0111\u1EA7u m\xF9a", "H\u1EA1 m\u1ED9t Slime b\u1EB1ng H\u1ECFa c\u1EA7u", 3, (s) => s.fireKill],
  ["V\u01B0\u01A1ng mi\u1EC7n tr\xEAn m\xE2y", "H\u1EA1 Ho\xE0ng t\u1EED Slime xanh", 4, (s) => s.kills >= 4],
  ["Qua mi\u1EC1n s\u01B0\u01A1ng", "M\u1EDF l\u1ED1i v\xE0o r\u1EEBng", 5, (s) => s.win],
  ["Nh\xE0 n\xF4ng", "Thu ho\u1EA1ch c\xE2y \u0111\xE3 b\xF3n nh\u1EDBt", 4, (s) => s.crop.bonusHarvests > 0],
  ["B\u1EADc th\u1EA7y", "N\xE2ng m\u1ED9t k\u1EF9 n\u0103ng l\xEAn c\u1EA5p 5", 5, (s) => Math.max(...Object.values(s.skills)) === 5],
  ["Ng\u01B0\u1EDDi tu\u1EA7n r\u1EEBng", "Ho\xE0n th\xE0nh th\xEAm m\u1ED9t l\u01B0\u1EE3t s\u0103n", 8, (s) => s.round >= 1 && s.enemies.every((e) => !e.hp)]
];
function begin(s) {
  Object.assign(s, { lv: 1, xp: 0, points: 0, skills: { cast: 1, fire: 1 }, cd: { cast: 0, fire: 0 }, quest: 0, won: [], round: 0, kills: 0, found: 0, gel: 0, events: [], pops: [], drops: [], enemies: enemies(0), crop: { time: 0, boost: false, bonusHarvests: 0 }, flame: null, blast: null });
  s.land = makeLand();
  s.effects = [];
  s.lastElement = null;
  for (const k of Object.keys(skills)) {
    s.skills[k] = 1;
    s.cd[k] = 0;
  }
  Object.assign(s.p, stats(1), { hp: 100, mp: 60 });
}
function message(s, text) {
  s.events.push({ text, left: 1.8 });
  if (s.events.length > 5) s.events.shift();
}
function gain(s, xp) {
  if (s.lv === cap) return;
  s.xp += xp;
  while (s.lv < cap && s.xp >= need(s.lv)) {
    s.xp -= need(s.lv);
    s.lv++;
    s.points++;
    if (s.bag) {
      s.bag.potential += rules.potential;
      changed(s);
      s.signal?.("level");
    } else Object.assign(s.p, stats(s.lv));
    s.p.hp = s.p.maxHp;
    s.p.mp = s.p.maxMp;
    message(s, "L\xEAn c\u1EA5p " + s.lv + " \xB7 H\u1ED3i \u0111\u1EA7y HP v\xE0 MP");
  }
  if (s.lv === cap) s.xp = 0;
}
function milestones(s) {
  while (s.quest < quests.length && quests[s.quest][5](s)) {
    const [name, , , xp, reward] = quests[s.quest++];
    gain(s, xp);
    s.money += reward;
    message(s, name + " \xB7 +" + xp + " EXP \xB7 +" + reward + " ng\u1ECDc");
  }
  medals.forEach(([name, , reward, check], i) => {
    if (!s.won.includes(i) && check(s)) {
      s.won.push(i);
      s.money += reward;
      message(s, "\u2605 " + name + " \xB7 +" + reward + " ng\u1ECDc");
    }
  });
}
function requirement(s, k) {
  const passive = passiveDefs[k], rank = passive ? s.bag.passive[k] || 0 : s.skills[k];
  if (rank >= (passive ? 3 : skillCap)) return "T\u1ED1i \u0111a";
  if (passive && s.skills[passive.requires] < 2) return skills[passive.requires][0] + " c\u1EA5p 2";
  const level = passive ? passive.level + rank * 2 : rules.ranks[rank];
  if (s.lv < level) return "C\u1EA7n c\u1EA5p " + level;
  return s.points ? "" : "C\u1EA7n 1 \u0111i\u1EC3m";
}
function train(s, k) {
  if (!(Object.hasOwn(skills, k) || Object.hasOwn(passiveDefs, k)) || requirement(s, k)) return false;
  const ranks = passiveDefs[k] ? s.bag.passive : s.skills;
  ranks[k] = (ranks[k] || 0) + 1;
  s.points--;
  if (s.bag) changed(s);
  milestones(s);
  return true;
}
function hunt(s) {
  if (s.land.raid || s.quest < quests.length || s.enemies.some((e) => e.hp > 0)) return false;
  s.enemies = enemies(++s.round);
  respawn(s);
  message(s, "L\u01B0\u1EE3t s\u0103n " + s.round + " \xB7 \u0110\xE3 v\u1EC1 ru\u1ED9ng");
  return true;
}
function respawn(s) {
  const [a, base2] = estates[s.land.slot], x = s.explore?.checkpoint ? 220 + 120 * s.land.slot - 5 : a, z = s.explore?.checkpoint ? -2 : base2 + 7;
  Object.assign(s.p, { hp: s.p.maxHp, mp: s.p.maxMp, x, z, y: 0, vy: 0, cool: 1.75 });
  for (const a2 of [s.cam, s.cat]) Object.assign(a2, { x, z, vx: 0, vz: 0 });
  s.disc = s.flame = s.blast = null;
  s.cd.cast = s.cd.fire = 0;
}
function garden(s) {
  const c = s.crop, p = s.p;
  if (dist(p, farm) > 2.15) return false;
  if (c.time >= 60) {
    if (c.boost) c.bonusHarvests++;
    c.boost = false;
    c.time = 0;
    s.money += 2;
    gain(s, 8);
    p.hp = Math.min(p.maxHp, p.hp + 30);
    message(s, "Thu ho\u1EA1ch \xB7 +2 ng\u1ECDc \xB7 +8 EXP");
    milestones(s);
    return true;
  }
  if (!c.boost && s.gel > 0) {
    c.boost = true;
    if (s.bag) {
      take(s, "gel", 1);
      changed(s);
    } else s.gel--;
    message(s, "\u0110\xE3 b\xF3n nh\u1EDBt \xB7 C\xE2y l\u1EDBn nhanh g\u1EA5p 4");
    return true;
  }
  return false;
}
var active = (s, i) => i >= 5 || i < 2 || i === 2 && s.enemies.slice(0, 2).every((e) => !e.hp) || i >= 3 && !s.enemies[i - 1].hp;

// explore.mjs
var zones2 = [];
var props = [];
var beasts = [];
var at = (x) => x < 180 ? null : zones2[Math.round((x - 220) / 60)];
var zone2 = (name, kind, x, z) => {
  const a = { name, kind, x: 220 + zones2.length * 60, z: 0, anchor: { x, z }, props: [] };
  zones2.push(a);
  return a;
};
function add(a, key, x, z, name = "", info = {}) {
  const p = { id: props.length, key, x: (a?.x || 0) + x, z, name, ...info };
  props.push(p);
  if (a) a.props.push(p);
  return p;
}
function mob(a, kind, x, z) {
  x += a.x;
  const d = monsters[kind], boss = kind === "guardian";
  beasts.push({ id: 720 + beasts.length, kind, boss, level: d.lv, name: d.name, type: d.type, x, z, home: { x, z }, hp: d.hp, maxHp: d.hp, atk: d.atk, def: d.lv, speed: d.speed, range: boss ? 2.2 : 1.35, hit: 0, cool: 0.4, wind: 0, raid: true, wild: true });
}
for (const [i, [a, b]] of estates.entries()) {
  const x = a + 7.65, z = b + 3.55;
  const h = zone2("Nh\xE0 s\u1ED1 " + (i + 1), "home", x, z), cellar = zone2("H\u1EA7m nh\xE0 " + (i + 1), "cellar", x, z);
  add(null, "door", x, z, "V\xE0o nh\xE0", { dest: [h.x, 4] });
  add(h, "door", 0, 6, "Ra s\xE2n", { dest: [x, z + 1.8] });
  add(h, "bed", -6, -3, "Ngh\u1EC9 ng\u01A1i", { owner: i, solid: true });
  add(h, "shelf", -2.5, -4, "\u0110\u1ECDc s\xE1ch", { chest: "shelf", solid: true });
  add(h, "bench", 1, -4, "Ch\u1EBF t\u1EA1o");
  add(h, "stove", 5, -4, "L\xF2 r\xE8n");
  add(h, "table", 0, 0, "", { solid: true });
  add(h, "chair", -1.6, 0);
  add(h, "chair", 1.6, 0);
  add(h, "ladder", 6, 2, "Xu\u1ED1ng h\u1EA7m", { dest: [cellar.x, 4] });
  add(h, "shared", -6, 2, "R\u01B0\u01A1ng chung");
  add(cellar, "ladder", 0, 6, "L\xEAn nh\xE0", { dest: [h.x + 4.8, 2] });
  add(cellar, "wood", -6, -3, "R\u01B0\u01A1ng g\u1ED7", { chest: "wood" });
  add(cellar, "ore", 5, -3, "\u0110\xE0o than", { ore: 1 });
  mob(cellar, "cellar", -2, -2);
}
var hill = zone2("\u0110\u1EC9nh Ba V\xEC", "hill", -87, -75);
var mine = zone2("Hang \u0110\xE1", "mine", 104, -77);
var deep = zone2("M\u1ECF tinh th\u1EC3", "deep", 104, -77);
add(null, "ladder", -87, -75, "Leo l\xEAn \u0111\u1ED3i", { dest: [hill.x, 4] });
add(hill, "ladder", 0, 6, "Xu\u1ED1ng n\xFAi", { dest: [-87, -74] });
add(hill, "iron", -6, -3, "R\u01B0\u01A1ng s\u1EAFt", { chest: "iron" });
mob(hill, "meadow", 3, -1);
add(null, "gate", 104, -77, "V\xE0o Hang \u0110\xE1", { dest: [mine.x, 4] });
add(null, "gate", 103, -89, "V\xE0o Hang \u0110\xE1", { dest: [mine.x, 4] });
add(mine, "gate", 0, 6, "Ra kh\u1ECFi hang", { dest: [104, -76] });
add(mine, "ladder", 0, -5, "Xu\u1ED1ng m\u1ECF s\xE2u", { dest: [deep.x, 4] });
add(deep, "ladder", 0, 6, "L\xEAn c\u1EEDa hang", { dest: [mine.x, -3] });
for (const [a, types] of [[mine, [0, 1, 2, 3, 3, 1]], [deep, [3, 4, 5, 4, 5, 3]]]) {
  types.forEach((ore, i) => add(a, "ore", i < 3 ? -6 : 6, i % 3 * 3.8 - 4, "\u0110\xE0o " + veins[ore][1].toLowerCase(), { ore, solid: true }));
}
mob(mine, "bat", -3, 0);
mob(mine, "rock", 3, -3);
mob(deep, "guardian", 0, -2);
add(deep, "ancient", 0, -5, "R\u01B0\u01A1ng c\u1ED5", { chest: "ancient" });
var fresh = () => ({ opened: [], paid: [], iron: 0, peak: 0, cellar: 0, read: 0, checkpoint: false });
function inside(x, z) {
  const a = at(x);
  return !!a && Math.abs(x - a.x) < 8.4 && Math.abs(z) < 6.45 && !a.props.some((o) => o.solid && Math.abs(o.x - x) < 0.7 && Math.abs(o.z - z) < 0.6);
}
function closest(s) {
  let best = 2.36, found;
  for (const o of at(s.p.x)?.props || props) {
    if (!o.name || s.explore.opened.includes(o.id) || s.rocks[o.id]?.until > s.time) continue;
    const d = range(o, s.p);
    if (d < best) {
      best = d;
      found = o;
    }
  }
  return found;
}
function interact(s, k) {
  const o = closest(s), q = s.explore;
  if (!o || o.id !== k || s.time < (s.nextUse || 0)) return;
  s.nextUse = s.time + 0.26;
  const a = at(s.p.x);
  if (o.dest) {
    teleport(s, ...o.dest);
    if (at(o.dest[0]) === hill) q.peak = 1;
  } else if (o.key === "bed") {
    s.p.hp = s.p.maxHp;
    s.p.mp = s.p.maxMp;
    if (o.owner === s.land.slot) q.checkpoint = true;
    message(s, "H\u1ED3i \u0111\u1EA7y HP v\xE0 MP" + (o.owner === s.land.slot ? " \xB7 \u0110\xE3 ghi \u0111i\u1EC3m h\u1ED3i sinh" : ""));
  } else if (o.chest) {
    if (a === deep && s.raiders.some((e) => e.kind === "guardian" && e.hp)) return message(s, "\u0110\xE1nh b\u1EA1i Vua th\u1EA1ch anh tr\u01B0\u1EDBc");
    q.opened.push(k);
    if (a.kind === "cellar") q.cellar++;
    const [gold, ...items2] = treasures[o.chest];
    s.land.gold += gold;
    items2.forEach((id, i) => markDrop(s, stack(id), { x: s.p.x + Math.cos(i * 2) * 0.76, z: s.p.z + Math.sin(i * 2) * 0.76 }));
    message(s, "\u0110\xE3 m\u1EDF \xB7 +" + gold + " v\xE0ng \xB7 " + items2.length + " v\u1EADt ph\u1EA9m");
  } else if (o.key === "ore") {
    const [id, name, need2, hp] = veins[o.ore], b = s.bag;
    if (!["pick", "ironPick"].includes(b.slots[b.selected]?.id) || s.p.mining < need2) return message(s, "C\u1EA7m cu\u1ED1c chim \xB7 S\u1EE9c \u0111\xE0o " + need2 + " tr\u1EDF l\xEAn");
    let n = s.rocks[k];
    if (!n || n.until) n = s.rocks[k] = { hp };
    n.hp -= s.p.mining;
    n.hit = s.time;
    wear(s, b.selected);
    if (n.hp <= 0) {
      n.until = s.time + 38;
      markDrop(s, stack(id, 1 + Math.floor(Math.random() * 2)), { x: (s.p.x + o.x) / 2, z: (s.p.z + o.z) / 2 });
      if (id === "iron") q.iron++;
      gain(s, 4);
      message(s, name + " \xB7 +4 EXP");
    }
  }
}
function rewards(s) {
  for (const [key, , n, g] of errands) {
    if (s.explore[key] < n || s.explore.paid.includes(key)) continue;
    s.explore.paid.push(key);
    s.land.gold += g;
    gain(s, 10);
    message(s, "Ho\xE0n t\u1EA5t kh\xE1m ph\xE1 \xB7 +" + g + " v\xE0ng \xB7 +10 EXP");
  }
}

// actions.mjs
function perform(s, key, args) {
  if (!Array.isArray(args)) return;
  const [i, j, k] = args, b = s.bag, valid = (x) => Number.isInteger(x) && x >= 0 && x <= CUR;
  if (key === "craft") return craft(s);
  if (key === "reserve") {
    for (const id of Object.keys(b.reserve)) b.reserve[id] = insert(s, stack(id, b.reserve[id]));
    return changed(s);
  }
  if (key === "settle") {
    const c = b.slots[CUR];
    if (!c) return;
    const n = insert(s, c);
    b.slots[CUR] = n ? { ...c, count: n } : null;
    if (n) {
      const dst = grid.find((v) => !b.slots[v]);
      if (dst != null) exchange(s, CUR, dst);
      else discard(s, CUR, true);
    }
    return changed(s);
  }
  if (key === "distribute" && Array.isArray(i) && i.length <= 45 && i.every(valid)) return distribute(s, i, !!j);
  if (key === "trade" && j === true && typeof i === "string" && Object.hasOwn(items, i)) return trade(s, i, true);
  if (key === "train" && typeof i === "string") return train(s, i);
  if (key === "stat" && typeof i === "string" && Object.hasOwn(rules.increments, i) && b.potential > 0) {
    b.alloc[i] = (b.alloc[i] || 0) + 1;
    b.potential--;
    return changed(s);
  }
  if (key === "bind" && typeof i === "string" && Object.hasOwn(activeDefs, i) && valid(j) && j < 6) {
    const idx = b.bar.indexOf(i);
    if (idx !== -1) b.bar[idx] = b.bar[j];
    b.bar[j] = i;
    s.signal?.("bind");
    return changed(s);
  }
  if (!valid(i)) return;
  switch (key) {
    case "choose":
      if (i < 9) {
        b.selected = i;
        changed(s);
      }
      break;
    case "exchange":
      if (valid(j)) return exchange(s, i, j);
      break;
    case "discard":
      return discard(s, i, !!j);
    case "trade":
      if (!j) return trade(s, i, false, !!k);
      break;
    case "move":
      return move(s, i, !!j);
    case "quick":
      return quick(s, i);
    case "use":
      return use(s, i);
    case "enhance":
      return enhance(s, i);
  }
}

// walk.mjs
var width = 325;
var size = width * 279;
var code = (x, z) => Math.round(x) + 162 + (Math.round(z) + 139) * width;
var coords = (k) => [k % width - 162, Math.floor(k / width) - 139];
var dirs = [1, -1, width, -width, width + 1, width - 1, 1 - width, -1 - width];
var targets = { ...portalStops, ...stops, ...Object.fromEntries(estates.map((_, i) => ["meet" + i, [26 + (i - 2) * 2, 8 + Math.abs(i - 2)]])), ...Object.fromEntries(estates.map(([x, z], i) => ["yard" + i, [x, z + 8]])) };
function navigation(walls2) {
  const cost = new Uint8Array(size);
  for (let z = -138; z <= 138; z++) for (let x = -161; x <= 161; x++) {
    if (wet(x, z) || walls2.some((w) => Math.abs(x - w.x) < w.w * 0.5 + 0.59 && Math.abs(z - w.z) < w.d * 0.5 + 0.59)) continue;
    cost[code(x, z)] = roadDist(x, z) < 1.53 ? 1 : 4;
  }
  const cache = /* @__PURE__ */ new Map();
  function route(p, name) {
    if (!Object.hasOwn(targets, name)) return [];
    const end = code(...targets[name]);
    if (!cost[end]) return [];
    if (!cache.has(end)) {
      const prev2 = new Int32Array(size), best = new Float64Array(size).fill(Infinity);
      const buckets = [[end]];
      best[end] = 0;
      for (let d = 0; d < buckets.length; d++) for (const n of buckets[d] || []) {
        if (best[n] !== d) continue;
        for (let i = 0; i < dirs.length; i++) {
          const k2 = n + dirs[i];
          if (!cost[k2]) continue;
          const nd = d + (i < 4 ? 5 : 7) * cost[k2];
          if (nd >= best[k2]) continue;
          if (i >= 4 && (!cost[n + Math.sign(dirs[i]) * width] || !cost[k2 - Math.sign(dirs[i]) * width])) continue;
          best[k2] = nd;
          prev2[k2] = n;
          (buckets[nd] ??= []).push(k2);
        }
      }
      if (cache.size > 9) cache.delete(cache.keys().next().value);
      cache.set(end, prev2);
    }
    const prev = cache.get(end);
    let k = code(p.x, p.z);
    if (!cost[k]) k = dirs.map((d) => k + d).find((j) => prev[j]);
    if (!k || !prev[k] && k !== end) return [];
    const line = [];
    for (let d = 0; k && line.length < 700; ) {
      const next = prev[k];
      if (next - k !== d) {
        line.push(coords(k));
        d = next - k;
      }
      k = next;
    }
    if (line.length > 1 && Math.hypot(p.x - line[0][0], p.z - line[0][1]) < 0.7) line.shift();
    if (name.startsWith("tower")) line.push(targets[name]);
    return line;
  }
  return route;
}

// pool.mjs
var pools = { fx: [], pop: [], bolt: [], dust: [] };
function borrow(key) {
  return pools[key].pop() || {};
}
function recycle(key, value) {
  if (pools[key].length < 96) pools[key].push(value);
}
function advance(list, key, dt) {
  let j = 0;
  for (const v of list) {
    if (key === "fx" ? (v.t += dt) < 0.76 : (v.left -= dt) > 0) list[j++] = v;
    else recycle(key, v);
  }
  list.length = j;
}

// elements.mjs
var elements = ["fire", "water", "lightning", "wind", "earth"];
var pairs = [
  ["water", "lightning", "S\xF3ng s\xE9t"],
  ["fire", "water", "B\xF9ng h\u01A1i"],
  ["fire", "lightning", "C\u1EA7u l\u1EEDa t\xEDch \u0111i\u1EC7n"],
  ["fire", "wind", "L\u1ED1c l\u1EEDa"],
  ["water", "wind", "V\xF2i r\u1ED3ng"],
  ["earth", "fire", "Dung nham"],
  ["earth", "water", "S\xF3ng b\xF9n"],
  ["wind", "lightning", "Xo\xE1y s\xE9t"],
  ["earth", "lightning", "\u0110\u1ECBa l\xF4i"],
  ["earth", "wind", "L\u1ED1c \u0111\xE1"]
];
var all = (s) => s.raiders ? s.enemies.concat(s.raiders) : s.land.raid ? s.enemies.concat(s.land.raid.list) : s.enemies;
var nearby = (s, point, r2) => all(s).filter((e) => e.hp > 0 && active(s, e.id) && dist(e, point) <= r2).sort((a, b) => dist(a, point) - dist(b, point));
function fx(s, key, point, size2 = 3) {
  const v = borrow("fx");
  v.key = key;
  v.x = point.x;
  v.z = point.z;
  v.size = size2;
  v.t = 0;
  s.effects.push(v);
}
function status(e, k, o) {
  if (k === "fire") {
    e.burn = 3;
    e.nextBurn = 1;
  }
  if (k === "water") e.wet = 5;
  if (k === "earth") {
    e.stun = 1.6;
    e.wind = 0;
  }
  if (k === "wind") e.pull = { x: o.x, z: o.z, t: 1.6 };
}
function combo(s, k, hit2) {
  if (!elements.includes(k)) return;
  const a = s.lastElement;
  s.lastElement = { k, time: s.time };
  if (!a || a.k === k || s.time - a.time > 3) return;
  const n = pairs.findIndex((v) => v.includes(a.k) && v.includes(k));
  if (n < 0) return;
  s.lastElement = null;
  const center = nearby(s, s.p, 8)[0] || { x: s.p.x + s.p.dx * 2, z: s.p.z + s.p.dz * 2 };
  fx(s, "pair" + (n + 1) + "_", center, 5.5);
  message(s, "\u2726 " + pairs[n][2]);
  s.combo = { name: pairs[n][2], end: s.time + 1.6 };
  for (const e of nearby(s, center, 3.8)) {
    status(e, a.k, center);
    status(e, k, center);
    hit2(s, e, k, 0.68 * (pairs[n].includes("lightning") ? 1.2 : 1));
  }
}
function special(s, k, hit2) {
  const p = s.p, ability = spell(s, k);
  if (s.cd[k] > 0) return;
  if (p.mp < ability.cost) {
    message(s, "Kh\xF4ng \u0111\u1EE7 mana");
    return;
  }
  s.cd[k] = ability.cd;
  p.mp -= ability.cost;
  const target = nearby(s, p, 8)[0], aim = target || { x: p.x + p.dx * 2.2, z: p.z + p.dz * 2.2 };
  if (k === "slash") {
    fx(s, k, nearby(s, p, 2.7)[0] || { x: p.x + p.dx, z: p.z + p.dz }, 2.7);
    for (const e of nearby(s, p, ability.range)) hit2(s, e, k);
  } else if (k === "water") {
    wetArea(s, ability.range);
    fx(s, k, p, 6.4);
    for (const e of nearby(s, p, ability.range)) {
      const len2 = dist(p, e) || 1;
      e.x += (e.x - p.x) / len2 * 0.85;
      e.z += (e.z - p.z) / len2 * 0.85;
      status(e, k, p);
      hit2(s, e, k);
    }
  } else if (k === "lightning") {
    const seen = /* @__PURE__ */ new Set();
    let point = p;
    for (let i = 0; i < 4; i++) {
      const e = nearby(s, point, i ? 5 : ability.range).find((e2) => !seen.has(e2));
      if (!e) break;
      fx(s, k, e, 3.1);
      seen.add(e);
      hit2(s, e, k, (1 - i * 0.12) * (e.wet > 0 ? 1.2 : 1));
      e.wet = 0;
      point = e;
    }
    if (!seen.size) fx(s, k, aim);
  } else {
    fx(s, k, aim, 4.5);
    for (const e of nearby(s, aim, ability.range)) {
      status(e, k, aim);
      hit2(s, e, k);
    }
  }
  if (k === "slash" && s.bag && ["blade", "star"].includes(s.bag.slots[s.bag.selected]?.id)) wear(s, s.bag.selected);
  combo(s, k, hit2);
}
function updateStatus(s, e, dt, hit2) {
  for (const name of ["stun", "wet"]) if (e[name] > 0) e[name] -= dt;
  if (e.burn > 0) {
    e.burn -= dt;
    e.nextBurn -= dt;
    if (e.nextBurn <= 0) {
      e.nextBurn += 1;
      hit2(s, e, "fire", 0.19);
    }
  }
  if (e.pull?.t > 0) {
    e.pull.t -= dt;
    e.x += (e.pull.x - e.x) * dt * 2.5;
    e.z += (e.pull.z - e.z) * dt * 2.5;
  }
  return !e.hp || e.stun > 0;
}

// combat.mjs
function pop(s, a, text, kind) {
  const v = borrow("pop");
  v.x = a.x;
  v.z = a.z;
  v.text = text;
  v.kind = kind;
  v.left = 0.8;
  s.pops.push(v);
}
function hurt(s, amount) {
  const p = s.p;
  if (s.bag?.buffs.shield > 0) amount = Math.ceil(amount / 2);
  p.hp = Math.max(0, p.hp - amount);
  p.cool = rules.iframe;
  pop(s, p, "\u2212" + amount, "hurt");
  s.signal?.("hurt");
  if (!p.hp) {
    if (s.bag) s.bag.buffs = {};
    respawn(s);
    if (s.bag) changed(s);
    message(s, "M\u1EF1c \u0111\xE3 \u0111\u01B0a b\u1EA1n v\u1EC1 ru\u1ED9ng");
    s.signal?.("lost");
  }
}
function updatePlayer(s, dt) {
  const b = s.bag;
  if (!b) return;
  for (const k in b.buffs) {
    const left = b.buffs[k], n = b.buffs[k] = left - dt;
    if (n <= 0) {
      delete b.buffs[k];
      changed(s);
    }
    if (rules.status[k][3] && Math.ceil(n) < Math.ceil(left) && !s.p.cool) {
      hurt(s, rules.status[k][3]);
      if (!s.bag.buffs[k]) break;
    }
  }
}
function hit(s, e, k, mult = 1) {
  if (e.hp <= 0 || !active(s, e.id)) return;
  const crit = Math.random() * 100 < s.p.crit;
  const amount = damage(spell(s, k).power * mult * (crit ? s.p.critDmg / 100 : 1) * (1 + 0.025 * Math.min(s.land.rare, 10)), e.def);
  e.hp = Math.max(0, e.hp - amount);
  e.hit = 0.17;
  pop(s, e, (crit ? "\u2726 " : "\u2212") + amount, crit ? "critical" : k);
  s.signal?.("strike", { e, crit });
  if (e.hp === 0) {
    const xp = e.raid ? e.boss ? 22 : 4 : 10 + 5 * e.level + (e.id >= 3 ? 18 : 0);
    if (!e.raid) {
      s.kills++;
      s.credit?.(e);
    }
    s.land.gold += e.raid ? 2 + s.land.wave : 2;
    s.fireKill ||= k === "fire";
    markDrop(s, stack("gel", e.raid ? e.boss ? 4 : 1 : e.id >= 3 ? 3 : 1), e);
    for (const [id, chance] of monsters[e.kind || "meadow"].loot) if (Math.random() < chance) markDrop(s, stack(id), e);
    if (e.boss || Math.random() < 0.15) markDrop(s, stack("shard"), e);
    s.money += e.raid ? 1 : 1 + e.id;
    gain(s, xp);
    message(s, e.name + " \xB7 +" + xp + " EXP");
  }
}
function attack(s, k) {
  const p = s.p, a = spell(s, k);
  if (s.cd[k] > 0 || k === "cast" && s.disc || k === "fire" && s.flame) return;
  if (p.mp < a.cost) {
    message(s, "Kh\xF4ng \u0111\u1EE7 mana \xB7 D\xF9ng Boomerang");
    return;
  }
  let dx = p.dx, dz = p.dz;
  const target = all(s).filter((e) => e.hp && active(s, e.id) && dist(p, e) < (k === "cast" ? 6.75 : 8)).sort((a2, b) => dist(a2, p) - dist(b, p))[0];
  if (!p.walk && target) {
    const l = dist(target, p) || 1;
    dx = (target.x - p.x) / l;
    dz = (target.z - p.z) / l;
  }
  p.mp -= a.cost;
  s.cd[k] = a.cd;
  combo(s, k, hit);
  const bolt = borrow("bolt");
  bolt.hits ??= [];
  bolt.hits.length = 0;
  Object.assign(bolt, { x: p.x, z: p.z, dx, dz, t: 0 });
  s[k === "fire" ? "flame" : "disc"] = bolt;
}
function fight(s, dt, input) {
  const p = s.p;
  updatePlayer(s, dt);
  p.mp = Math.min(p.maxMp, p.mp + dt * rules.mpRegen);
  if (p.x < 170 && p.z > 3.5 || s.land && Math.abs(p.x - estates[s.land.slot][0]) < 12 && Math.abs(p.z - estates[s.land.slot][1] - 8) < 9) p.hp = Math.min(p.maxHp, p.hp + dt * rules.regen);
  if (!s.shared && defense(s, dt)) message(s, "B\u1EA3o v\u1EC7 th\xE0nh c\xF4ng \xB7 +" + 25 * s.land.wave + " v\xE0ng");
  advance(s.effects, "fx", dt);
  for (const k of ["slash", "water", "lightning", "wind", "earth"]) {
    s.cd[k] = Math.max(0, s.cd[k] - dt);
    if (input[k]) special(s, k, hit);
    input[k] = false;
  }
  for (const k of ["cast", "fire"]) {
    s.cd[k] = Math.max(0, s.cd[k] - dt);
    if (input[k]) attack(s, k);
    input[k] = false;
  }
  if (input.tend) garden(s);
  input.tend = false;
  if (s.disc) {
    const d = s.disc;
    d.t += dt;
    if (d.t < spell(s, "cast").range / 15) {
      d.x += d.dx * dt * 14;
      d.z += d.dz * dt * 14;
    } else {
      const r2 = dist(p, d);
      if (r2 < 0.42) {
        s.disc = null;
        recycle("bolt", d);
      } else {
        d.x += (p.x - d.x) * dt * 17 / r2;
        d.z += (p.z - d.z) * dt * 17 / r2;
      }
    }
    for (const e of all(s)) if (e.hp && active(s, e.id) && dist(d, e) < 1.11 && !d.hits.includes(e.id)) {
      hit(s, e, "cast");
      d.hits.push(e.id);
    }
  }
  if (s.blast && (s.blast.left -= dt) <= 0) s.blast = null;
  if (s.flame) {
    const d = s.flame;
    d.t += dt;
    d.x += d.dx * dt * 13;
    d.z += d.dz * dt * 13;
    if (d.t > 0.61 || all(s).some((e) => e.hp && active(s, e.id) && dist(d, e) < 0.96)) {
      const targets2 = all(s).filter((e) => e.hp && active(s, e.id) && dist(d, e) <= spell(s, "fire").range);
      for (const e of targets2) {
        e.burn = 3;
        e.nextBurn = 1;
        hit(s, e, "fire");
      }
      s.blast = { x: d.x, z: d.z, left: 0.26 };
      s.flame = null;
      recycle("bolt", d);
    }
  }
  for (const g of [...s.gems, ...s.drops]) {
    if (g.got) continue;
    if (g.wait > 0) {
      if (!s.shared) g.wait -= dt;
      continue;
    }
    const near = dist(p, g) < 1.15;
    if (!near && !(s.disc && dist(g, s.disc) < 1.05)) continue;
    if ((g.item || g.count) && s.bag) {
      const item2 = g.item || stack("gel", g.count), n = insert(s, item2);
      if (n < item2.count) {
        pop(s, p, "+" + (item2.count - n) + " " + (item2.id === "gel" ? "nh\u1EDBt" : "v\u1EADt ph\u1EA9m"), "loot");
        changed(s);
      }
      if (n) {
        g.item = { ...item2, count: n };
        g.wait = 0.5;
        continue;
      }
      s.remote ||= !near;
      g.got = true;
      continue;
    }
    g.got = true;
    s.remote ||= !near;
    if (g.count) {
      s.gel += g.count;
      pop(s, p, "+" + g.count + " nh\u1EDBt", "loot");
    } else {
      s.found++;
      s.money++;
      gain(s, 5);
      pop(s, p, "+1 ng\u1ECDc", "loot");
    }
  }
  for (let i = s.drops.length - 1; i >= 0; i--) if (s.drops[i].got) s.drops.splice(i, 1);
  for (const e of all(s)) {
    if (s.shared || !e.hp || !active(s, e.id)) continue;
    tickEnemy(s, e, dt);
  }
  s.crossed ||= Math.abs(p.x) < 6 && p.z < 2.68 && p.z > -17;
  s.jumped ||= p.y > 0.87 && Math.abs(p.z - 3) < 0.3 && Math.abs(p.x) < 4.92;
  const won = s.win;
  s.win ||= Math.abs(p.x) < 10 && p.z < -14.2 && p.z > -23 && !s.enemies[4].hp;
  if (!won && s.win) s.signal?.("victory");
  s.crop.time = Math.min(60, s.crop.time + dt * (s.crop.boost ? 4 : 1));
  if (s.events.length && (s.events[0].left -= dt) < 0) s.events.shift();
  advance(s.pops, "pop", dt);
  milestones(s);
}
function tickEnemy(s, e, dt) {
  const p = s.p;
  const r2 = dist(p, e);
  e.hit = Math.max(0, e.hit - dt);
  e.cool = Math.max(0, e.cool - dt);
  if (updateStatus(s, e, dt, hit) || e.raid && !e.wild && raider(s, e, dt)) return;
  if (e.wind > 0) {
    e.wind = Math.max(0, e.wind - dt);
    if (!e.wind) {
      e.cool = e.id >= 3 ? 1.1 : 1.6;
      if (r2 < e.range && !p.cool && p.y < 0.68) {
        const n = damage(e.atk, p.def);
        if (s.bag) {
          const status2 = { fire: "burn", ice: "slow", green: "poison" }[e.type];
          if (status2 && (e.type !== "green" || e.wild)) s.bag.buffs[status2] = rules.status[status2][2];
          for (let i = 36; i <= 40; i++) if (i !== 40 || s.bag.slots[i]?.id === "buckler") wear(s, i);
        }
        hurt(s, n);
      }
    }
  } else if ((e.raid || p.z < 2.6) && r2 < 7.6 && (!e.wild || dist(e.home, p) < 12)) {
    if (r2 < e.range * 0.86 && !e.cool) e.wind = e.id >= 3 ? 0.94 : 0.62;
    else if (r2 > e.range * 0.62 && !e.hit) {
      e.x += (p.x - e.x) * e.speed * dt / r2;
      e.z += (p.z - e.z) * e.speed * dt / r2;
    }
  } else {
    const d = e.wild ? 1.3 : 0;
    e.x += (e.home.x + Math.sin(s.time + e.id) * d - e.x) * dt * 1.25;
    e.z += (e.home.z + Math.cos(s.time * 0.8 + e.id) * d - e.z) * dt * 1.25;
  }
}

// game.mjs
var clamp = (x, a, b) => Math.min(b, Math.max(x, a));
var len = Math.hypot;
function walkingMultiplier(dx, dz) {
  const minor = Math.min(Math.abs(dx), Math.abs(dz));
  const q = clamp((minor - 0.1) / (Math.sin(Math.PI / 8) - 0.1), 0, 1);
  return 1 + (rules.diagonal - 1) * q * q * (3 - 2 * q);
}
function damper(obj, target, w, dt) {
  for (let k of ["x", "z"]) {
    const v = "v" + k, a = obj[k] - target[k], b = (obj[v] + w * a) * dt, e = Math.exp(-w * dt);
    obj[v] = (obj[v] - w * b) * e;
    obj[k] = target[k] + (a + b) * e;
  }
}
function newGame(walls2) {
  const p = { x: 0, z: 7, y: 0, vy: 0, dx: 0, dz: 1, hp: 3, cool: 0, walk: false }, cam = { x: 0, z: 7, vx: 0, vz: 0 }, cat = { x: -1, z: 7.38, vx: 0, vz: 0 };
  const cows = [[-3.1, -1.2], [3, -0.7], [-0.1, -4.7], [4.55, -4.3]].map(([x, z], i) => ({ x, z, state: i % 3, face: i % 2 ? 1 : -1, timer: i + 0.7 }));
  const gems = [[-1.42, 5.1], [0.3, 1.45], [-1.4, -3.4], [2, -6.2]].map(([x, z]) => ({ x, z }));
  const s = { p, cat, cam, cows, gems, money: 0, disc: null, time: 0, win: false, jumps: 0 };
  begin(s);
  function overlaps(w, x, z, y) {
    if (y >= w.h) return false;
    const dx = Math.max(0, Math.abs(x - w.x) - w.w * 0.5), dz = Math.max(0, Math.abs(z - w.z) - w.d * 0.5);
    const dy = Math.max(0, y + 0.25 - w.h);
    return dx * dx + dz * dz + dy * dy < 0.0625;
  }
  function blocked(x, z, y) {
    return walls2.some((w) => overlaps(w, x, z, y));
  }
  function motion(dt, input) {
    const { p: p2, cam: cam2, cat: cat2 } = s;
    let l = len(input.x, input.z);
    if (l > 0.05) {
      p2.dx = input.x / l;
      p2.dz = input.z / l;
    }
    p2.walk = l > 0.05;
    p2.cool = Math.max(0, p2.cool - dt);
    if (input.jump && p2.y === 0) {
      p2.vy = 7.7;
      s.jumps++;
    }
    input.jump = false;
    p2.vy -= 19 * dt;
    const height = Math.max(0, p2.y + p2.vy * dt);
    if (!blocked(p2.x, p2.z, height)) p2.y = height;
    else if (p2.vy < 0) {
      p2.vy = 0;
      if (!p2.walk) {
        const w = walls2.find((w2) => overlaps(w2, p2.x, p2.z, height));
        const edge = w.z + (p2.z >= w.z ? 1 : -1) * (w.d * 0.5 + 0.26);
        if (!blocked(p2.x, edge, 0)) p2.z = edge;
      }
    }
    if (!p2.y) p2.vy = 0;
    s.dash = Math.max(0, (s.dash || 0) - dt);
    s.evade = Math.max(0, (s.evade || 0) - dt);
    if (input.dash && !s.evade) {
      s.dash = 0.21;
      s.evade = 1.6;
      p2.cool = Math.max(0.27, p2.cool);
    }
    input.dash = false;
    if (p2.walk) {
      const pace = Math.hypot(p2.x, p2.z) > 16 && roadDist(p2.x, p2.z) < 2 ? rules.road : rules.pace;
      const speed = dt * (s.dash > 0 ? rules.dash : pace * (p2.speed / 100) * (s.bag?.buffs.slow > 0 ? 0.55 : 1) * walkingMultiplier(p2.dx, p2.dz)) * Math.min(1, l);
      if (p2.x > 180) {
        if (inside(p2.x + p2.dx * speed, p2.z)) p2.x += p2.dx * speed;
        if (inside(p2.x, p2.z + p2.dz * speed)) p2.z += p2.dz * speed;
      } else {
        let x = clamp(p2.x + p2.dx * speed, -161, 161), z = clamp(p2.z + p2.dz * speed, -138, 138);
        if (bounds(x, p2.z) && !blocked(x, p2.z, p2.y)) p2.x = x;
        if (bounds(p2.x, z) && !blocked(p2.x, z, p2.y)) p2.z = z;
      }
    }
    damper(cam2, p2, 8.7, dt);
    damper(cat2, { x: p2.x - p2.dx * 1.22 - (Math.abs(p2.dx) > 0.4 ? 0 : 1.06), z: p2.z - p2.dz * 0.69 + 0.36 }, 6.9, dt);
  }
  function step(dt, input) {
    const { cows: cows2 } = s;
    s.time += dt;
    grow(s, dt);
    motion(dt, input);
    if (!s.shared || s.leader) for (const c of cows2) {
      c.timer -= dt;
      if (c.timer <= 0) {
        c.state = (c.state + 1 + Math.floor(Math.random() * 2)) % 3;
        c.timer = 1.8 + Math.random() * 3;
        c.face = Math.random() < 0.5 ? -1 : 1;
        c.dz = Math.random() - 0.5;
      }
      if (c.state === 2) {
        const x = c.x + dt * c.face * 0.62, z = c.z + dt * (c.dz || 0);
        if (Math.abs(x) > 5.25 || blocked(x, z, 0)) c.face *= -1;
        else {
          c.x = x;
          c.z = clamp(z, -5.4, 0.42);
        }
      }
    }
    fight(s, dt, input);
  }
  return { s, step, blocked, motion };
}

// room.mjs
function member(s, i) {
  const a = s.bag.slots;
  return {
    i,
    p: s.p,
    lv: s.lv,
    style: s.style ?? null,
    showFx: s.showFx && s.time - s.showFx.start < 4 ? s.showFx : null,
    workPose: s.workPose,
    disc: s.disc,
    flame: s.flame,
    blast: s.blast,
    gear: [a[s.bag.selected], ...a.slice(36, 41)].map((o) => o?.id || null),
    swing: s.cd.slash > 0.14,
    emote: s.emote?.until > s.time ? s.emote.k : null,
    status: Object.keys(s.bag.buffs)
  };
}
var actions = ["jump", "dash", "tend", ...Object.keys(skills)];
var pick = (s, keys2) => Object.fromEntries(keys2.split(" ").map((k) => [k, s[k]]));
var personal = "explore bag p cat lv xp points money skills quest won round kills gel crop gems found remote jumped fireKill win crossed jumps style";
var local = "gold seeds rare harvest wet planted slot seed seen wave raid chests defended";
var shared = "time cows enemies drops";
function room(walls2, users, saved2) {
  const route = navigation(walls2);
  const games = users.map(() => newGame(walls2)), states = games.map((g) => g.s);
  const first = states[0], inputs = states.map(() => ({ x: 0, z: 0 })), online = /* @__PURE__ */ new Set();
  if (saved2) {
    if (![1, 2].includes(saved2.v) || saved2.who.join("|") !== users.join("|") || saved2.fields.length !== 10) throw Error("Sai b\u1EA3n l\u01B0u Wi-Fi");
    Object.assign(first, saved2.common);
    Object.assign(first.land, { fields: saved2.fields, env: saved2.env, clock: saved2.clock });
  }
  const wild = saved2?.wild || [[-65, 93], [-54, 96], [-61, 101], [-50, 104], [97, -87], [109, -87], [102, -93], [104, -81]].map(([x, z], j) => {
    const boss = j === 2 || j === 6, level = (j < 4 ? 6 : 11) + (boss ? 3 : 0), hp = level * (boss ? 17 : 9);
    return { id: 600 + j, type: boss ? j === 6 ? "king" : "sky" : j < 4 ? "green" : "fire", name: boss ? j < 4 ? "Ch\xFAa \u0111\u1EA7m l\u1EA7y" : "Vua hang \u0111\xE1" : j < 4 ? "Slime r\xEAu" : "Slime dung nham", level, x, z, home: { x, z }, hp, maxHp: hp, atk: 8 + level * 2, def: level + 2, speed: 1.92, range: boss ? 2.1 : 1.21, cool: 0, wind: 0, hit: 0, raid: true, boss, wild: true };
  });
  for (const e of beasts) if (!wild.some((v) => v.id === e.id)) wild.push(structuredClone(e));
  const rocks = saved2?.rocks || {};
  const raiders = [];
  const chest = saved2?.chest || { rev: 0, slots: Array(18).fill(null) };
  if (chest.slots?.length !== 18 || !Number.isSafeInteger(chest.rev)) throw Error("R\u01B0\u01A1ng l\u1ED7i");
  const chat = [];
  let revision = 1;
  for (const [i, s] of states.entries()) {
    if (saved2) {
      Object.assign(s, saved2.players[i].data);
      Object.assign(s.land, saved2.players[i].land);
    }
    Object.assign(s, { ...pick(first, shared), shared: true, owners: states, raiders });
    Object.assign(s.land, { slot: i, env: first.land.env, clock: first.land.clock, fields: first.land.fields });
    initBag(s, saved2?.players[i].data.bag);
    if (!validBag({ ...s.bag, slots: [...chest.slots, ...Array(28).fill(null)] })) throw Error("V\u1EADt ph\u1EA9m kh\xF4ng h\u1EE3p l\u1EC7");
    s.explore ??= fresh();
    s.rocks = rocks;
    s.chest = chest;
    s.chat = chat;
    const [x, z] = estates[i];
    if (saved2?.region !== "lam") {
      teleport(s, x, z + 7);
      if (s.land.raid) for (const e of s.land.raid.list) {
        e.x = x;
        e.z = z + 16;
        e.home = { x: e.x, z: e.z };
      }
    } else Object.assign(s.cam, { x: s.p.x, z: s.p.z });
    s.credit = (e) => {
      for (const other of states) if (other !== s) {
        other.kills++;
        if (online.has(other.land.slot) && range(other.p, e) < 10) gain(other, 5 + e.level);
      }
    };
  }
  function save2() {
    return {
      v: 2,
      chest,
      rocks,
      region: "lam",
      wild,
      who: users,
      common: pick(first, shared),
      env: first.land.env,
      clock: first.land.clock,
      fields: first.land.fields,
      players: states.map((s) => ({ data: pick(s, personal), land: pick(s.land, local) }))
    };
  }
  function leave(i) {
    if (states[i].bag.slots[45]) perform(states[i], "settle", []);
    online.delete(i);
    inputs[i] = { x: 0, z: 0 };
    states[i].p.walk = false;
    states[i].path = null;
    states[i].effects = [];
    states[i].disc = states[i].flame = null;
  }
  function flash(s, id, at2 = s.p) {
    if (s.showFx && s.time - s.showFx.start < 1.6) return;
    s.showFx = { id, x: at2.x, z: at2.z, start: s.time };
  }
  function tick(dt) {
    if (!online.size) return;
    for (const g of first.drops) if (g.wait > 0) g.wait = Math.max(0, g.wait - dt);
    const playing = [...online].map((i) => states[i]);
    raiders.length = 0;
    for (const e of wild) {
      if (!e.hp) {
        e.wait = (e.wait ?? monsters[e.kind]?.respawn ?? (e.boss ? 150 : 65)) - dt;
        if (e.wait <= 0) Object.assign(e, e.home, { hp: e.maxHp, wait: null, wind: 0, burn: 0, stun: 0, pull: null });
      }
      if (playing.some((v) => range(v.p, e.home) < 30)) raiders.push(e);
    }
    for (const s of states) {
      if (defense(s, dt)) message(s, "B\u1EA3o v\u1EC7 th\xE0nh c\xF4ng \xB7 +" + 25 * s.land.wave + " v\xE0ng");
      if (s.land.raid) raiders.push(...s.land.raid.list);
    }
    for (const [i, s] of states.entries()) {
      s.leader = s === playing[0];
      if (online.has(i)) {
        if (s.time > (inputs[i].until || 0)) inputs[i].x = inputs[i].z = 0;
        const input = inputs[i], p = s.p;
        if (s.path?.length) {
          let [x, z] = s.path[0];
          if (Math.hypot(x - p.x, z - p.z) < 0.32) s.path.shift();
          if (!s.path.length) {
            input.x = input.z = 0;
            s.path = null;
            message(s, "\u0110\xE3 \u0111\u1EBFn n\u01A1i");
          } else {
            const [a, b] = s.path[0], r2 = Math.hypot(a - p.x, b - p.z) || 1;
            input.x = (a - p.x) / r2;
            input.z = (b - p.z) / r2;
            if (r2 < (s.lastRange ?? 1e6) - 0.015) s.movingAt = s.time;
            s.lastRange = r2;
            if (s.time - s.movingAt > 1.2) {
              s.path = null;
              input.x = input.z = 0;
              message(s, "L\u1ED1i b\u1ECB ch\u1EB7n \xB7 H\xE3y \u0111i v\xF2ng qua");
            }
          }
        }
        const beforeJump = s.jumps, beforeDash = s.evade || 0, beforeMP = s.p.mp, beforeLevel = s.lv;
        games[i].step(dt, input);
        rewards(s);
        const style = s.style;
        if (style && (style.on === "jump" && s.jumps > beforeJump || style.on === "dash" && s.evade > beforeDash || style.on === "skill" && s.p.mp < beforeMP - 0.5 || style.on === "level" && s.lv > beforeLevel)) flash(s, style.id);
        const markers = [[-3, 0], [103, -89], [-85, 32], [-60, 98], [26, 8]];
        markers.forEach(([x, z], j) => {
          if (!s.land.chests.includes(j) && range(s.p, { x, z }) < 1.32) {
            s.land.chests.push(j);
            s.money += 3;
            s.land.gold += 10;
            message(s, "Pha l\xEA \xB7 +3 ng\u1ECDc \xB7 +10 v\xE0ng");
          }
        });
      } else {
        s.time += dt;
        grow(s, dt);
      }
    }
    for (const e of all(first)) {
      if (!e.hp || !active(first, e.id)) continue;
      const target = playing.reduce((a, b) => range(a.p, e) < range(b.p, e) ? a : b);
      tickEnemy(target, e, dt);
    }
    if (playing.some((s) => s.win)) for (const s of states) s.win = true;
  }
  function command(i, m) {
    if (!online.has(i) || !m || typeof m !== "object") return;
    const s = states[i], l = s.land, u = inputs[i], k = m.k;
    if (m.op === "style") {
      if (!Number.isInteger(k) || k < 0 || k >= 244) return;
      if (m.on === "play") {
        flash(s, k);
        return;
      }
      if (m.on === "off") {
        s.style = null;
        s.showFx = null;
        return;
      }
      if (["jump", "dash", "skill", "farm", "level"].includes(m.on)) {
        s.style = { id: k, on: m.on };
        flash(s, k);
      }
      return;
    }
    if (m.op === "interact") {
      s.path = null;
      u.x = u.z = 0;
      interact(s, k);
      return;
    }
    if (m.op === "walk" && at(s.p.x) && k !== "stop") return message(s, "Ra ngo\xE0i tr\u01B0\u1EDBc khi \u0111i b\u1ED9 theo b\u1EA3n \u0111\u1ED3");
    if (m.op === "chest") {
      if (m.rev !== chest.rev || !Number.isInteger(k) || k < 0 || k >= 18) return;
      const item2 = chest.slots[k];
      if (item2) {
        const left = insert(s, item2);
        if (left === item2.count) return;
        chest.slots[k] = left ? { ...item2, count: left } : null;
      } else {
        const j = m.index;
        if (!Number.isInteger(j) || j < 0 || j >= 36 || !s.bag.slots[j] || s.bag.rev !== m.bagRev) return;
        chest.slots[k] = s.bag.slots[j];
        s.bag.slots[j] = null;
      }
      chest.rev++;
      changed(s);
      return;
    }
    if (m.op === "emote" && Number.isInteger(k) && k >= 0 && k < 6) {
      s.emote = { k, until: s.time + 3 };
      return;
    }
    if (m.op === "chat" && typeof k === "string" && k.trim() && s.time >= (s.nextChat || 0)) {
      s.nextChat = s.time + 0.45;
      chat.push({ i, text: k.replace(/[<>\x00-\x1f]/g, " ").slice(0, 120).trim(), t: s.time });
      if (chat.length > 15) chat.shift();
      return;
    }
    if (m.op === "bag") return perform(s, k, m.args);
    if (m.op === "move") {
      for (const axis of ["x", "z"]) u[axis] = Number.isFinite(m[axis]) ? Math.max(-1, Math.min(m[axis], 1)) : 0;
      if (u.x || u.z) s.path = null;
      u.until = s.time + 0.55;
      for (const a of actions) if (m[a] === true) u[a] = true;
    } else if (m.op === "walk" && typeof k === "string" && k.length < 20) {
      s.path = k === "stop" ? null : route(s.p, k === "market" ? "meet" + i : k);
      s.movingAt = s.time;
      s.lastRange = Infinity;
      u.x = u.z = 0;
      if (s.path && !s.path.length) message(s, "H\xE3y di chuy\u1EC3n ra kho\u1EA3ng tr\u1ED1ng");
    } else if (m.op === "portal" && typeof k === "string" && Object.hasOwn(destinations, k)) {
      if (towerAt(s.p) < 0 || l.raid || s.p.cool > 0 || all(s).some((e) => e.hp && range(e, s.p) < 3.3)) {
        message(s, "C\u1EA7n \u0111\u1EE9ng \u1EDF c\u1EEDa th\xE1p v\xE0 r\u1EDDi giao tranh");
        return;
      }
      const [a, b] = destinations[k];
      s.path = null;
      u.x = u.z = 0;
      teleport(s, a + (k === "market" ? (i - 2) * 2 : 0), b + (k === "market" ? Math.abs(i - 2) : 0));
      s.effects.push({ key: "water", x: s.p.x, z: s.p.z, t: 0, size: 3.7 });
      message(s, "\u0110\xE3 d\u1ECBch chuy\u1EC3n");
    } else if (m.op === "farm") {
      if (!["seed", "irrigate", "boost", "harvest"].includes(k) || !Array.isArray(m.cells)) return;
      let n = 0, last = "";
      for (const id of new Set(m.cells.slice(0, 128))) {
        if (!Number.isInteger(id) || id < 0 || id >= 640) continue;
        const reason = care(s, id % 64, k, Math.floor(id / 64));
        if (reason) last = reason;
        else {
          n++;
          revision++;
          if (s.style?.on === "farm" && n === 1) flash(s, s.style.id, spot(Math.floor(id / 64), id % 64));
          if (k === "harvest") gain(s, 6);
        }
      }
      if (!n && last && s.events.at(-1)?.text !== last) message(s, last);
    } else if (m.op === "seed" && Number.isInteger(k) && k >= 0 && k < 6) l.seed = k;
    else if (m.op === "buy" && Number.isInteger(k) && k >= 0 && k < 6) shop(s, k);
    else if (m.op === "travel" && [0, 1, 2, 3, 4 + i, 9].includes(k)) {
      s.path = null;
      u.x = u.z = 0;
      if (!travel(s, k)) message(s, "Ch\u01B0a th\u1EC3 di chuy\u1EC3n nhanh");
    } else if (m.op === "train" && Object.hasOwn(skills, k)) train(s, k);
    else if (m.op === "hunt" && states.every((v) => !v.land.raid) && hunt(s)) {
      for (const v of states) {
        v.enemies = s.enemies;
        v.round = s.round;
      }
    } else if (m.op === "wave") {
      if (!summon(s)) message(s, "H\xE3y v\u1EC1 ru\u1ED9ng c\u1EE7a m\xECnh \u0111\u1EC3 g\u1ECDi Slime");
    } else if (m.op === "sleep") {
      if (online.size !== 1 || states.some((v) => v.land.raid) || !sleep(s)) message(s, "Ch\u1EC9 ng\u1EE7 qua \u0111\xEAm khi b\u1EA1n \u1EDF m\u1ED9t m\xECnh v\xE0 kh\xF4ng c\xF3 \u0111\u1EE3t Slime");
    }
  }
  function frame(i, withFields = false) {
    const s = states[i];
    return {
      path: s.path || [],
      ...pick(s, shared + " " + personal + " cd dash evade pops events workPose disc flame blast"),
      workPose: s.workPose || null,
      chest,
      chat,
      rocks,
      pops: [...online].flatMap((j) => states[j].pops),
      effects: [...online].flatMap((j) => states[j].effects),
      raiders,
      land: { ...pick(s.land, local), clock: s.land.clock, env: s.land.env, fields: withFields ? s.land.fields : void 0 },
      peers: [...online].map((j) => member(states[j], j)),
      users
    };
  }
  return { player: first, states, online, leave, command, tick, frame, save: save2, get revision() {
    return revision;
  } };
}

// sync.mjs
var keys = "explore rocks p cat time cows enemies drops lv xp points money skills quest won round kills gel crop gems found remote jumped fireKill win crossed jumps cd dash evade pops events workPose disc flame blast effects raiders path peers chest chat".split(" ");
var version = "lam5";
function receive(raw, max = 4096) {
  if (typeof raw !== "string" || raw.length > max) return null;
  try {
    return JSON.parse(raw, (k, v) => {
      if (["__proto__", "prototype", "constructor"].includes(k) || /[<>]/.test(k) || typeof v === "string" && /[<>]/.test(v)) throw Error();
      return v;
    });
  } catch {
    return null;
  }
}
function stream(r2, i) {
  let rev = -1, fields = -1, last = -10, bag = -1, seq = 0, force = true, old = {};
  return {
    input(m) {
      if (!m || typeof m !== "object" || !["style", "interact", "chest", "chat", "emote", "bag", "move", "walk", "portal", "farm", "seed", "buy", "travel", "train", "hunt", "wave", "sleep"].includes(m.op)) return;
      if (m.op === "bag") {
        if (!Number.isSafeInteger(m.seq) || m.seq !== seq + 1) return;
        seq = m.seq;
        force = true;
      }
      r2.command(i, m);
    },
    next() {
      const time = r2.player.time, full = r2.revision !== rev || time - last >= 0.55;
      if (full) {
        last = time;
        rev = r2.revision;
      }
      const v = r2.frame(i, full), out = { seq };
      if (full) {
        const signature = JSON.stringify(v.land.fields);
        if (signature !== fields) {
          out.fields = v.land.fields;
          fields = signature;
        }
      }
      delete v.land.fields;
      const signals = r2.states[i].signals;
      if (signals?.length) out.signals = signals.splice(0);
      if (force || bag !== v.bag.rev) {
        out.bag = v.bag;
        bag = v.bag.rev;
        force = false;
      } else out.buffs = v.bag.buffs;
      for (const k of [...keys, "land"]) {
        const x = JSON.stringify(v[k] ?? null);
        if (old[k] !== x) {
          old[k] = x;
          out[k] = v[k] ?? null;
        }
      }
      if (v.p.walk || !old.rest || time - old.rest > 0.18) {
        out.p = v.p;
        old.rest = time;
      }
      return JSON.stringify(out);
    }
  };
}

// server/store.mjs
import { createHash } from "node:crypto";
var origin = "https://dexmangasite.github.io";
var auth = "https://ep-purple-wildflower-bi3ipxlq.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth";
var base = "https://ep-purple-wildflower-bi3ipxlq.apirest.c-5.ap-southeast-1.aws.neon.tech/neondb/rest/v1/farming_saves";
var digest = (t) => createHash("sha256").update(t).digest("hex");
async function storage(key) {
  if (!key || key.length < 24) throw Error("Missing WORLD_SECRET");
  const email = "world-" + digest("id" + key).slice(0, 28) + "@songlam.invalid", password = digest("pw" + key);
  let token, uid, expires = 0;
  async function login() {
    const post = (path) => fetch(auth + "/" + path + "/email", { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify({ email, password, ...path === "sign-up" ? { name: "Song Lam Service" } : {} }) });
    let res = await post("sign-in");
    if ([401, 400, 403].includes(res.status)) {
      const error = await res.json();
      if (error.code === "INVALID_EMAIL_OR_PASSWORD" || error.code === "USER_NOT_FOUND") res = await post("sign-up");
      else throw Error("Login " + res.status + " " + error.code);
    }
    if (!res.ok) throw Error("Login " + res.status + " " + (await res.json()).code);
    const session = await res.json();
    uid = session.user?.id;
    const cookie = res.headers.getSetCookie().map((x) => x.split(";")[0]).join("; ");
    if (!uid || !cookie) throw Error("Server session unavailable");
    res = await fetch(auth + "/token", { headers: { cookie, Origin: origin } });
    if (!res.ok) throw Error("JWT " + res.status);
    token = (await res.json()).token;
    if (!token) throw Error("JWT missing");
    expires = Number(JSON.parse(Buffer.from(token.split(".")[1], "base64url")).exp) * 1e3;
  }
  const request = async (push, state) => {
    if (!token || Date.now() + 3e4 > expires) await login();
    const headers = { Authorization: "Bearer " + token, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=representation" };
    const res = await fetch(base + (push ? "?on_conflict=player_id&select=player_id" : "?select=state&player_id=eq." + encodeURIComponent(uid)), {
      method: push ? "POST" : "GET",
      headers,
      body: push ? JSON.stringify({ player_id: uid, state, updated_at: (/* @__PURE__ */ new Date()).toISOString() }) : void 0
    });
    if (!res.ok) {
      if (res.status === 401) expires = 0;
      throw Error("Neon " + res.status);
    }
    return (await res.json())[0];
  };
  return {
    load: async () => {
      const row = await request(false);
      return row ? JSON.parse(row.state) : null;
    },
    save: async (data) => {
      if ((await request(true, data))?.player_id !== uid) throw Error("Save not confirmed");
    }
  };
}

// server/start.mjs
import { readFileSync } from "node:fs";
var local2 = process.argv.includes("--local") && !process.env.RENDER;
var names = players_default.map((a) => a[0]);
var pending = /* @__PURE__ */ new Map();
var walls = JSON.parse(readFileSync(new URL("./walls.json", import.meta.url), "utf8"));
var db = local2 ? null : await storage(process.env.WORLD_SECRET);
var saved = await db?.load();
var r = room(walls, names, saved);
for (const s of r.states) {
  s.signals = [];
  s.signal = (name, value) => {
    if (!["lost", "harvest", "strike", "break"].includes(name)) return;
    if (s.signals.length >= 24) s.signals.shift();
    s.signals.push([name, name === "strike" ? { crit: value.crit } : value]);
  };
}
var busy = false;
var dirty = false;
var healthy = true;
var ending = false;
var previous = "";
var lastSaved = 0;
async function save() {
  if (!db || busy || !dirty) return;
  const data = JSON.stringify(r.save());
  dirty = false;
  if (data === previous) return;
  busy = true;
  try {
    await db.save(data);
    healthy = true;
    lastSaved = Date.now();
    previous = data;
  } catch (e) {
    console.error("Save failed", e.message);
    dirty = true;
    healthy = false;
  } finally {
    busy = false;
  }
}
if (db && !saved) {
  dirty = true;
  await save();
  if (!healthy) throw Error("Initial storage unavailable");
}
var web = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ game: "Song Lam", version, online: r.online.size, capacity: 5, diagonal: rules.diagonal, pixelFX: 244, storage: local2 ? "sandbox" : healthy ? "Neon" : "retry", lastSaved }));
});
var wss = new WebSocketServer({ noServer: true, maxPayload: 4096, perMessageDeflate: false });
web.on("upgrade", (req, socket, head) => {
  const allowed = local2 ? /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(req.headers.origin) : req.headers.origin === "https://dexmangasite.github.io";
  if (ending || !allowed || req.url !== "/song-lam" || wss.clients.size >= 32) return socket.destroy();
  wss.handleUpgrade(req, socket, head, (ws) => wss.emit("connection", ws));
});
wss.on("connection", (ws) => {
  let i, link, last = performance.now(), budget = 140;
  const timeout = setTimeout(() => ws.close(4001), 1e4);
  ws.on("error", () => ws.terminate());
  ws.on("pong", () => ws.alive = true);
  ws.on("message", (raw) => {
    const now = performance.now();
    budget = Math.min(140, budget + (now - last) * 0.09);
    last = now;
    if (--budget < 0) return ws.close(4008);
    const m = receive(raw.toString());
    if (!m || typeof m !== "object") return;
    if (!link) {
      const n = m.i;
      if (m.v !== version) return ws.close(4004);
      if (!Number.isInteger(n) || !players_default[n] || typeof m.pass !== "string" || !timingSafeEqual(createHash2("sha256").update(m.pass).digest(), Buffer.from(players_default[n][1], "hex"))) return ws.close(4003);
      i = n;
      clearTimeout(timeout);
      const old = pending.get(i);
      if (old) {
        r.leave(i);
        old.ws.close(4009);
      }
      link = stream(r, i);
      pending.set(i, { ws, link });
      r.online.add(i);
      ws.send(link.next());
      return;
    }
    if (pending.get(i)?.ws !== ws) return;
    if (m.op === "ping" && Number.isFinite(m.t)) return ws.send(JSON.stringify({ pong: m.t }));
    try {
      link.input(m);
      dirty = true;
    } catch {
      ws.close(4008);
    }
  });
  ws.on("close", () => {
    clearTimeout(timeout);
    if (pending.get(i)?.ws !== ws) return;
    pending.delete(i);
    r.leave(i);
    dirty = true;
    save();
  });
});
var prior = performance.now();
var acc = 0;
var steps = 0;
setInterval(() => {
  const now = performance.now(), dt = Math.min(0.25, (now - prior) / 1e3);
  prior = now;
  if (!r.online.size || ending) return;
  dirty = true;
  acc += dt;
  while (acc >= 1 / 60) {
    r.tick(1 / 60);
    acc -= 1 / 60;
    if (++steps % 3 === 0) for (const { ws, link } of pending.values()) {
      if (ws.readyState === 1 && ws.bufferedAmount < 65536) ws.send(link.next());
    }
  }
}, 1e3 / 60);
setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.alive === false) ws.terminate();
    else {
      ws.alive = false;
      ws.ping();
    }
  }
}, 15e3);
setInterval(save, 5e3);
process.on("SIGTERM", async () => {
  ending = true;
  while (busy) await new Promise((r2) => setTimeout(r2, 80));
  await save();
  for (const ws of wss.clients) ws.close(1012);
  process.exit(0);
});
web.listen(Number(process.env.PORT) || 4193, local2 ? "127.0.0.1" : "0.0.0.0", () => console.log("Song Lam ready \xB7 " + version));
