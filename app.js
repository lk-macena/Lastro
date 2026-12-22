// Configuracao e dados iniciais
const KEY = "lastro:v1";
const BAK_KEY = "lastro:bak";
const EMPTY = [];
const DN = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];
const IN = ["D", "S", "T", "Q", "Q", "S", "S"];
const MS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const COL = {
  o: "#FF5B1F",
  t: "#4FB3BF",
  l: "#C8E6A0",
  v: "#C9BBE3",
  g: "#F3F0E8",
};
const FORM_IDS = ["bw", "wx", "wr", "rn", "in1", "in2", "in3"];
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) =>
  d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
let now = new Date(),
  TODAY = iso(now),
  WD = now.getDay();
const D = (s) => new Date(s + "T12:00:00");
const addD = (s, n) => {
  const d = D(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
const wkStart = (s) => addD(s, -((D(s).getDay() + 6) % 7));
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const fmt = (d) => d.slice(8) + "/" + d.slice(5, 7);
const norm = (s) =>
  String(s || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
const parseNum = (raw) => {
  const s = String(raw ?? "")
    .trim()
    .replace(",", ".");
  if (!/^(\d+(\.\d+)?|\.\d+)$/.test(s)) return null;
  const v = Number(s);
  return isFinite(v) ? v : null;
};
const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
const DEFWK = [
  [
    "Peito, ombro e tríceps",
    "o",
    [
      ["Supino inclinado", 4, "8–10"],
      ["Supino reto", 3, "8–10"],
      ["Crucifixo na máquina", 3, "10–12"],
      ["Desenvolvimento com halteres", 3, "8–10"],
      ["Elevação lateral", 4, "12–15"],
      ["Tríceps na corda", 3, "10–12"],
      ["Tríceps francês", 3, "10–12"],
    ],
  ],
  [
    "Inferiores A",
    "t",
    [
      ["Barra guiada / Leg press", 4, "8–10"],
      ["Cadeira flexora", 3, "10–12"],
      ["Mesa flexora", 3, "10–12"],
      ["Elevação pélvica", 4, "8–12"],
      ["Cadeira abdutora", 3, "12–15"],
      ["Panturrilha em pé", 4, "12–20"],
      ["Abdominal supra", 3, "15–20"],
      ["Abdominal infra", 3, "12–15"],
    ],
  ],
  [
    "Costas e bíceps",
    "l",
    [
      ["Puxada alta supinada", 4, "8–10"],
      ["Remada baixa", 3, "8–10"],
      ["Remada máquina neutra", 3, "10–12"],
      ["Crucifixo inverso", 3, "12–15"],
      ["Rosca direta", 3, "8–10"],
      ["Rosca Scott", 3, "10–12"],
      ["Antebraço", 3, "8–10"],
      ["Extensão lombar", 3, "12–15"],
    ],
  ],
  [
    "Inferiores B",
    "v",
    [
      ["Leg press", 4, "10–12"],
      ["Cadeira extensora", 3, "12–15"],
      ["Mesa flexora", 3, "10–12"],
      ["Panturrilha", 4, "12–20"],
      ["Cadeira adutora", 3, "10–12"],
      ["Afundo com halteres", 3, "10 cada perna"],
      ["Prancha", 3, "30–60 s"],
      ["Abdominal infra", 3, "12–15"],
    ],
  ],
  [
    "Superior completo",
    "g",
    [
      ["Puxada alta", 3, ""],
      ["Remada baixa", 3, "8–10"],
      ["Supino inclinado", 4, "8–10"],
      ["Desenvolvimento", 3, ""],
      ["Elevação lateral", 3, ""],
      ["Crucifixo inverso", 3, "12–15"],
      ["Bíceps (exercício à escolha)", 3, ""],
      ["Tríceps (exercício à escolha)", 3, ""],
    ],
  ],
];
const DEFRT = () => [
  {
    id: "r1",
    name: "Mobilidade",
    min: 15,
    items: [
      {
        id: "d1",
        n: "Chin tuck (retração cervical)",
        v: "2 × 10 repetições",
        c: "Recolha o queixo suavemente, sem inclinar a cabeça.",
      },
      {
        id: "d2",
        n: "Wall slides",
        v: "2 × 10 repetições",
        c: "Deslize os braços na parede mantendo controle das costelas.",
      },
      {
        id: "d3",
        n: "Open book",
        v: "10 por lado",
        c: "Deitado de lado, gire o tronco acompanhando a mão.",
      },
      {
        id: "d4",
        n: "Cat-cow",
        v: "10 repetições",
        c: "Alterne suavemente entre flexionar e estender a coluna.",
      },
      {
        id: "d5",
        n: "Alongamento do flexor do quadril",
        v: "30 segundos por lado",
        c: "Mantenha a pelve estável e evite arquear a lombar.",
      },
      {
        id: "d6",
        n: "90/90 de quadril",
        v: "10 alternâncias",
        c: "Alterne os lados controlando a rotação dos quadris.",
      },
      {
        id: "d7",
        n: "Dead bug",
        v: "2 × 10 repetições",
        c: "Movimente braço e perna opostos sem perder o controle lombar.",
      },
    ],
  },
];
let S;
try {
  S = JSON.parse(localStorage.getItem(KEY)) || {};
} catch (e) {
  S = {};
}
if (!isObj(S)) S = {};

// Estado de interface e utilitarios
let toastTm = null,
  lastTs = 0,
  idx = null,
  dirty = true;
const markDirty = () => {
  dirty = true;
};
const nextTs = () => {
  lastTs = Math.max(Date.now(), lastTs + 1);
  return lastTs;
};
function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTm);
  toastTm = setTimeout(() => {
    el.hidden = true;
  }, 3500);
}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    return true;
  } catch (e) {
    const msg =
      e && e.name === "QuotaExceededError"
        ? "Memória cheia: faça backup e limpe dados antigos."
        : "Não foi possível salvar no aparelho.";
    toast(msg);
    return false;
  }
};
function freshId(prefix, used) {
  let n = 1;
  while (used.has(prefix + n)) n++;
  const id = prefix + n;
  used.add(id);
  return id;
}
function collectUsedIds() {
  const used = new Set();
  (S.wk || []).forEach((w) =>
    (w.ex || []).forEach((e) => {
      if (e && e.id) used.add(e.id);
    }),
  );
  (S.logs || []).forEach((l) => {
    if (l && l.exId) used.add(l.exId);
  });
  Object.keys(S.exNames || {}).forEach((k) => used.add(k));
  return used;
}
const newExId = () => freshId("e", collectUsedIds());
function findExIdByName(name) {
  const kn = norm(name);
  if (!kn) return null;
  for (const w of S.wk)
    for (const e of w.ex) if (norm(e.n) === kn && e.id) return e.id;
  for (const k in S.exNames) if (norm(S.exNames[k]) === kn) return k;
  return null;
}
function mkWk() {
  S.wk = DEFWK.map((w, i) => ({
    id: "w" + (i + 1),
    name: w[0],
    col: w[1],
    ex: w[2].map((x) => ({ n: x[0], s: x[1], r: x[2] })),
  }));
  S.weekly = { 1: "w1", 2: "w2", 3: "w3", 4: "w4", 5: "w5" };
}
function fix() {
  const migrated = S.v !== 2;
  S.logs = Array.isArray(S.logs) ? S.logs : [];
  S.bw = Array.isArray(S.bw) ? S.bw : [];
  S.rest = Number(S.rest) || 90;
  S.sched = isObj(S.sched) ? S.sched : {};
  S.step = isObj(S.step) ? S.step : {};
  S.exNames = isObj(S.exNames) ? S.exNames : {};
  if (!Array.isArray(S.wk)) {
    if (
      isObj(S.plan) &&
      Object.values(S.plan).some((a) => Array.isArray(a) && a.length)
    ) {
      S.wk = [];
      S.weekly = {};
      const NM = [
          "Domingo",
          "Peito, ombro e tríceps",
          "Inferiores A",
          "Costas e bíceps",
          "Inferiores B",
          "Superior completo",
          "Sábado",
        ],
        CL = ["g", "o", "t", "l", "v", "g", "o"];
      [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
        const p = S.plan[d] || [];
        if (!p.length) return;
        const id = "w" + (S.wk.length + 1);
        S.wk.push({
          id: id,
          name: NM[d],
          col: CL[d],
          ex: p.map((n) => ({
            n: n,
            s: (S.sets || {})[n] || 3,
            r: (S.reps || {})[n] || "",
          })),
        });
        S.weekly[d] = id;
      });
    } else mkWk();
  }
  S.weekly = isObj(S.weekly) ? S.weekly : {};
  if (!Array.isArray(S.rt)) S.rt = DEFRT();
  if (!isObj(S.chk) || S.chk.d !== TODAY || !isObj(S.chk.on))
    S.chk = { d: TODAY, on: {} };
  const used = new Set(),
    nameToId = new Map();
  const regName = (n, id) => {
    const kn = norm(n);
    if (kn && !nameToId.has(kn)) nameToId.set(kn, id);
  };
  S.wk.forEach((w) => {
    if (isObj(w) && Array.isArray(w.ex))
      w.ex.forEach((e) => {
        if (isObj(e) && typeof e.id === "string" && e.id) {
          used.add(e.id);
          regName(e.n, e.id);
        }
      });
  });
  Object.keys(S.exNames).forEach((k) => {
    used.add(k);
    regName(S.exNames[k], k);
  });
  S.logs.forEach((l) => {
    if (isObj(l) && typeof l.exId === "string" && l.exId) {
      used.add(l.exId);
      regName(l.ex, l.exId);
    }
  });
  S.wk.forEach((w) => {
    if (!(w.col in COL)) w.col = "g";
    w.ex = w.ex.filter((e) => isObj(e) && typeof e.n === "string");
    w.ex.forEach((e) => {
      e.s = Math.min(8, Math.max(1, Math.round(Number(e.s)) || 3));
      e.r = typeof e.r === "string" ? e.r : "";
      if (typeof e.id !== "string" || !e.id) {
        const kn = norm(e.n);
        e.id = nameToId.get(kn) || freshId("e", used);
        regName(e.n, e.id);
      }
      if (!S.exNames[e.id] && e.n.trim()) S.exNames[e.id] = e.n.trim();
    });
  });
  const seenT = new Set();
  S.logs.forEach((l) => {
    if (typeof l.t === "number" && isFinite(l.t) && l.t > lastTs) lastTs = l.t;
  });
  S.logs.forEach((l) => {
    if (typeof l.exId !== "string" || !l.exId) {
      const kn = norm(l.ex);
      l.exId = nameToId.get(kn) || freshId("e", used);
      regName(l.ex, l.exId);
    }
    if (!S.exNames[l.exId] && l.ex) S.exNames[l.exId] = l.ex;
    if (typeof l.t !== "number" || !isFinite(l.t) || seenT.has(l.t))
      l.t = nextTs();
    seenT.add(l.t);
  });
  const newStep = {};
  Object.keys(S.step).forEach((k) => {
    if (used.has(k)) newStep[k] = S.step[k];
  });
  Object.keys(S.step).forEach((k) => {
    if (used.has(k)) return;
    const eid = nameToId.get(norm(k));
    if (eid && !(eid in newStep)) newStep[eid] = S.step[k];
  });
  S.step = newStep;
  S.v = 2;
  markDirty();
  return migrated;
}
if (fix() && localStorage.getItem(KEY) !== null) save();

// Estado da navegacao
let tab = "inicio",
  aMode = "dia",
  selD = TODAY,
  pick = false,
  rep = true,
  sess = null,
  open = null,
  wOpen = null,
  wEdit = false,
  evEx = null,
  rtOpen = null,
  rtEdit = false,
  rdelAsk = false,
  rest = null,
  ac = null,
  draft = {};
let ui = { bkOpen: false, bkVal: "", bkMsg: "", forms: {}, scrollX: {} },
  lastTab = null,
  lastScope = "",
  needChipScroll = false;
const formScope = () =>
  tab === "inicio"
    ? "inicio"
    : tab === "treinos" && wOpen
      ? "w:" + wOpen
      : tab === "rotinas"
        ? rtOpen
          ? "r:" + rtOpen
          : "rotinas"
        : "";
function saveUi() {
  const bkd = document.getElementById("bkd");
  if (bkd) ui.bkOpen = bkd.open;
  const bk = document.getElementById("bk");
  if (bk) ui.bkVal = bk.value;
  const bkm = document.getElementById("bkm");
  if (bkm) ui.bkMsg = bkm.textContent;
  if (lastScope) {
    const map = ui.forms[lastScope] || (ui.forms[lastScope] = {});
    FORM_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) map[id] = el.value;
    });
  }
  if (lastTab) {
    document.querySelectorAll(".chips").forEach((el, i) => {
      ui.scrollX[lastTab + ":" + i] = el.scrollLeft;
    });
  }
}
function restoreUi() {
  const bk = document.getElementById("bk");
  if (bk && ui.bkVal) bk.value = ui.bkVal;
  const bkm = document.getElementById("bkm");
  if (bkm && ui.bkMsg) bkm.textContent = ui.bkMsg;
  const sc = formScope(),
    map = sc && ui.forms[sc];
  if (map)
    FORM_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && id in map) el.value = map[id];
    });
  document.querySelectorAll(".chips").forEach((el, i) => {
    const k = tab + ":" + i;
    if (k in ui.scrollX) el.scrollLeft = ui.scrollX[k];
  });
}
function clearForm(scope, ids) {
  const map = ui.forms[scope];
  if (map)
    ids.forEach((id) => {
      delete map[id];
    });
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
}
function syncDate() {
  const n = new Date(),
    d = iso(n);
  now = n;
  if (d === TODAY) return false;
  const prev = TODAY;
  TODAY = d;
  WD = n.getDay();
  if (!S.chk || S.chk.d !== TODAY) {
    S.chk = { d: TODAY, on: {} };
    save();
  }
  if (selD === prev) selD = TODAY;
  return true;
}

// Indices e consultas do historico
function getIdx() {
  if (!dirty && idx) return idx;
  const byDayEx = new Map(),
    byDayExW = new Map(),
    byDayExLeg = new Map(),
    byEx = new Map(),
    days = new Set();
  const sorted = S.logs
    .slice()
    .sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : (a.t || 0) - (b.t || 0)));
  for (const l of sorted) {
    days.add(l.d);
    const eid = l.exId || norm(l.ex),
      k1 = l.d + "|" + eid;
    let a1 = byDayEx.get(k1);
    if (!a1) {
      a1 = [];
      byDayEx.set(k1, a1);
    }
    a1.push(l);
    if (l.wId) {
      const k2 = k1 + "|" + l.wId;
      let a2 = byDayExW.get(k2);
      if (!a2) {
        a2 = [];
        byDayExW.set(k2, a2);
      }
      a2.push(l);
    } else {
      let al = byDayExLeg.get(k1);
      if (!al) {
        al = [];
        byDayExLeg.set(k1, al);
      }
      al.push(l);
    }
    let a3 = byEx.get(eid);
    if (!a3) {
      a3 = [];
      byEx.set(eid, a3);
    }
    a3.push(l);
  }
  idx = {
    byDayEx: byDayEx,
    byDayExW: byDayExW,
    byDayExLeg: byDayExLeg,
    byEx: byEx,
    days: days,
    exIds: [...byEx.keys()],
  };
  dirty = false;
  return idx;
}
function logsForDayEx(ds, eid, wId) {
  const id = getIdx(),
    k1 = ds + "|" + eid;
  if (!wId) return id.byDayEx.get(k1) || EMPTY;
  const exact = id.byDayExW.get(k1 + "|" + wId),
    leg = id.byDayExLeg.get(k1);
  if (!exact && !leg) return EMPTY;
  if (!leg) return exact;
  if (!exact) return leg;
  return exact.concat(leg).sort((a, b) => (a.t || 0) - (b.t || 0));
}
function exLabel(eid) {
  if (S.exNames && S.exNames[eid]) return S.exNames[eid];
  const L = getIdx().byEx.get(eid);
  return L && L.length ? L[L.length - 1].ex : eid;
}
const WO = (id) => S.wk.find((w) => w.id === id);
const wkFor = (ds) => {
  const v = ds in S.sched ? S.sched[ds] : S.weekly[D(ds).getDay()];
  return v ? WO(v) || null : null;
};
const prog = (ds, w) => {
  let done = 0,
    tot = 0;
  w.ex.forEach((e) => {
    tot += e.s;
    done += Math.min(logsForDayEx(ds, e.id, w.id).length, e.s);
  });
  return { done: done, tot: tot };
};
function stat(ds) {
  const w = wkFor(ds);
  if (!w) return null;
  const p = prog(ds, w),
    pct = p.tot ? p.done / p.tot : 0;
  let st = ds === TODAY ? "Hoje" : ds > TODAY ? "Planejado" : "Perdido";
  if (pct >= 1) st = "Concluído";
  else if (pct > 0) st = "Parcial";
  return { w: w, p: p, pct: pct, st: st };
}
const ex_ = (eid) => {
  const w = WO(sess);
  return w && w.ex.find((e) => e.id === eid);
};
const stp = (eid) => (S.step && S.step[eid]) || 2.5;
const tmTxt = () => {
  const r = Math.max(0, Math.ceil((rest.end - Date.now()) / 1000));
  return r ? Math.floor(r / 60) + ":" + pad(r % 60) : "Pronto ✓";
};
const beep = () => {
  try {
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.connect(g);
    g.connect(ac.destination);
    o.frequency.value = 880;
    g.gain.value = 0.15;
    o.start();
    o.stop(ac.currentTime + 0.3);
  } catch (e) {}
};
function lastBefore(eid) {
  const L = getIdx().byEx.get(eid);
  if (!L) return null;
  for (let i = L.length - 1; i >= 0; i--) if (L[i].d < TODAY) return L[i];
  return null;
}
const dr = (eid) => {
  if (!draft[eid]) {
    const tW = logsForDayEx(TODAY, eid, sess),
      tAny = tW.length ? tW : logsForDayEx(TODAY, eid, null),
      l = tAny.length ? tAny[tAny.length - 1] : lastBefore(eid);
    draft[eid] = {
      kg: l ? l.kg : 20,
      r: l ? l.r : parseInt((ex_(eid) || {}).r) || 10,
    };
  }
  return draft[eid];
};

// Funcoes das telas
function inicio() {
  const w = wkFor(TODAY),
    s0 = stat(TODAY),
    pr = w ? s0.p : { done: 0, tot: 0 },
    pct = w ? s0.pct : 0,
    C = 201;
  const hr = now.getHours(),
    gr = hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite";
  const bw = S.bw.slice(-1)[0],
    trained = getIdx().days,
    ws = wkStart(TODAY);
  let mCnt = 0,
    streak = 0,
    nx = "",
    dots = "";
  trained.forEach((k) => {
    if (k.slice(0, 7) === TODAY.slice(0, 7)) mCnt++;
  });
  for (let i = 0; i < 52; i++) {
    const s = addD(ws, -7 * i);
    let any = false;
    for (let d = 0; d < 7; d++) if (trained.has(addD(s, d))) any = true;
    if (any) streak++;
    else if (i > 0) break;
  }
  for (let q = 0; q < 14; q++) {
    const k = addD(TODAY, q),
      x = wkFor(k);
    if (!x) continue;
    const p2 = prog(k, x);
    if (q === 0 && p2.tot && p2.done >= p2.tot) continue;
    nx =
      (q === 0 ? "Hoje" : q === 1 ? "Amanhã" : DN[D(k).getDay()]) +
      ": " +
      x.name;
    break;
  }
  const st = addD(ws, -77);
  for (let c = 0; c < 12; c++)
    for (let d = 0; d < 7; d++) {
      const k = addD(st, c * 7 + d);
      if (k > TODAY) continue;
      const on = trained.has(k);
      dots +=
        '<circle cx="' +
        (8 + c * 26.2) +
        '" cy="' +
        (8 + d * 14) +
        '" r="' +
        (on ? 5 : 2.5) +
        '" fill="' +
        (on ? "#C8E6A0" : "#4A545C") +
        '"/>';
    }
  const r0 = S.rt[0],
    rn = r0 ? r0.items.filter((i) => S.chk.on[i.id]).length : 0,
    rt_ = r0 ? r0.items.length : 0;
  let h =
    '<div><div class="lab">' +
    DN[WD] +
    " · " +
    now.getDate() +
    " de " +
    MS[now.getMonth()].toLowerCase() +
    "</div><h1>" +
    gr +
    "</h1></div>";
  h +=
    '<div class="pills">' +
    [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const k = addD(ws, i),
          dd = D(k),
          s = stat(k);
        return (
          '<button class="pill' +
          (k === TODAY ? " on" : "") +
          '" data-a="sw2" data-v="' +
          k +
          '" aria-label="' +
          DN[dd.getDay()] +
          " " +
          dd.getDate() +
          '"><small>' +
          IN[dd.getDay()] +
          '</small><span style="font-size:18px">' +
          dd.getDate() +
          "</span>" +
          (s && s.pct >= 1
            ? '<b style="font-size:11px;color:' +
              (k === TODAY ? "#14181D" : COL[s.w.col]) +
              '">✓</b>'
            : '<i style="background:' +
              (s ? (k === TODAY ? "#14181D" : COL[s.w.col]) : "none") +
              '"></i>') +
          "</button>"
        );
      })
      .join("") +
    "</div>";
  if (w)
    h +=
      '<div class="tile" style="background:' +
      (COL[w.col] || COL.g) +
      ';color:#14181D;min-height:0;gap:14px"><div class="row" style="align-items:center"><div><div class="lab" style="color:#14181D">' +
      s0.st +
      ' · hoje</div><div class="t" style="font-size:26px;margin-top:6px">' +
      esc(w.name) +
      '</div></div><svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true" style="flex:none"><circle cx="40" cy="40" r="32" fill="none" stroke="rgba(20,24,29,.2)" stroke-width="9"/><circle cx="40" cy="40" r="32" fill="none" stroke="#14181D" stroke-width="9" stroke-linecap="round" stroke-dasharray="' +
      pct * C +
      " " +
      C +
      '" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-size="18" font-family="DM Mono,monospace" fill="#14181D">' +
      Math.round(pct * 100) +
      '%</text></svg></div><div style="font-size:14px">' +
      w.ex.length +
      " exercícios · " +
      pr.done +
      "/" +
      pr.tot +
      ' séries</div><button class="go" style="background:#14181D;color:var(--giz)" data-a="wgo" data-v="' +
      esc(w.id) +
      '">' +
      (pct >= 1
        ? "Rever treino"
        : pr.done
          ? "Continuar treino"
          : "Iniciar treino") +
      "</button></div>";
  else
    h +=
      '<div class="tile" style="min-height:0"><div class="lab">Hoje</div><div class="t" style="font-size:26px">Dia de descanso</div><div class="sub" style="margin:0">Próximo · ' +
      esc(nx || "nada agendado") +
      '</div><button class="chip" style="align-self:flex-start" data-a="tab" data-v="agenda">Abrir agenda</button></div>';
  h +=
    '<div class="grid"><div class="tile" style="min-height:0"><div class="lab">Treinos no mês</div><div class="big">' +
    mCnt +
    '</div><div class="sub" style="margin:0">' +
    streak +
    (streak === 1 ? " semana seguida" : " semanas seguidas") +
    '</div></div><div class="tile" style="min-height:0"><div class="lab">Peso corporal</div><div class="big">' +
    (bw ? bw.kg : "—") +
    ' <small>kg</small></div><div class="add" style="gap:6px"><input id="bw" inputmode="decimal" placeholder="kg" aria-label="Peso em kg" style="height:44px;padding:0 10px"><button data-a="bw" style="height:44px;padding:0 12px">OK</button></div></div>';
  if (r0)
    h +=
      '<button class="tile wide" style="min-height:0" data-a="tab" data-v="rotinas"><div class="row"><div class="t">Mobilidade de hoje</div><span class="mono lab">' +
      rn +
      "/" +
      rt_ +
      '</span></div><div class="bar"><i style="width:' +
      (rt_ ? (rn / rt_) * 100 : 0) +
      '%;background:var(--mare)"></i></div></button>';
  h +=
    '<div class="tile wide"><div class="row"><div class="lab">Constância · 12 semanas</div></div><svg viewBox="0 0 316 106" width="100%" aria-hidden="true">' +
    dots +
    "</svg>" +
    (w
      ? '<div class="sub" style="margin:0">Próximo · ' +
        esc(nx || "nada agendado") +
        "</div>"
      : "") +
    "</div></div>";
  h +=
    '<details id="bkd" style="margin-top:6px"' +
    (ui.bkOpen ? " open" : "") +
    '><summary class="lab" style="min-height:44px;display:flex;align-items:center;cursor:pointer">Backup dos dados</summary><textarea id="bk" rows="3" placeholder="Gere um backup ou cole um aqui para restaurar"></textarea><div style="display:flex;gap:8px;margin-top:8px"><button class="go" style="flex:1;height:48px;font-size:15px" data-a="bkx">Gerar backup</button><button class="chip" style="height:48px" data-a="bks">Compartilhar</button><button class="chip" style="height:48px" data-a="bki">Restaurar</button></div><p class="empty" id="bkm"></p></details>';
  return h;
}
function dayCard(ds) {
  const s = stat(ds),
    dd = D(ds);
  let h =
    '<div class="lab" style="margin-top:6px">' +
    DN[dd.getDay()] +
    " · " +
    fmt(ds) +
    "</div>";
  if (!s)
    h +=
      '<div class="tile" style="min-height:0"><div class="t">Descanso</div><div class="sub" style="margin:0">Nenhum treino neste dia.</div></div>';
  else
    h +=
      '<div class="tile" style="background:' +
      (COL[s.w.col] || COL.g) +
      ';color:#14181D;min-height:0"><div class="row"><span class="lab" style="color:#14181D">' +
      s.st +
      '</span><span class="mono lab" style="color:#14181D">' +
      Math.round(s.pct * 100) +
      '%</span></div><div class="t" style="font-size:22px">' +
      esc(s.w.name) +
      '</div><div style="font-size:14px">' +
      s.w.ex.length +
      " exercícios · " +
      s.p.done +
      "/" +
      s.p.tot +
      " séries</div></div>";
  if (s && ds === TODAY)
    h +=
      '<button class="go" data-a="wgo" data-v="' +
      esc(s.w.id) +
      '">' +
      (s.p.done ? "Continuar treino" : "Iniciar treino") +
      "</button>";
  h +=
    '<button class="chip" style="align-self:flex-start" data-a="pk">' +
    (pick ? "Fechar" : s ? "Trocar treino" : "Escolher treino") +
    "</button>";
  if (pick)
    h +=
      '<div class="lab">Escolha o treino</div><button class="chip' +
      (rep ? " on" : "") +
      '" style="align-self:flex-start" data-a="rep">Repetir toda ' +
      DN[dd.getDay()].toLowerCase() +
      '</button><div class="grid">' +
      S.wk
        .map(
          (w) =>
            '<button class="tile" style="background:' +
            (COL[w.col] || COL.g) +
            ';color:#14181D;min-height:96px" data-a="pset" data-v="' +
            esc(w.id) +
            '"><div class="t">' +
            esc(w.name) +
            "</div></button>",
        )
        .join("") +
      '<button class="tile" style="min-height:96px;border:2px dashed #4A545C;background:none" data-a="pset" data-v=""><div class="t">Descanso</div></button></div>';
  return h;
}
function agenda() {
  const dt = D(selD),
    ws = wkStart(selD);
  let h =
    '<div><div class="lab">' +
    MS[dt.getMonth()] +
    " " +
    dt.getFullYear() +
    "</div><h1>Agenda</h1></div>";
  h +=
    '<div class="chips">' +
    [
      ["dia", "Dia"],
      ["sem", "Semana"],
      ["mes", "Mês"],
    ]
      .map(
        (m) =>
          '<button class="chip' +
          (aMode === m[0] ? " on" : "") +
          '" data-a="am" data-v="' +
          m[0] +
          '">' +
          m[1] +
          "</button>",
      )
      .join("") +
    '<button class="chip" data-a="ahoje">Hoje</button></div>';
  h +=
    '<div class="row" style="align-items:center"><button class="chip" data-a="an" data-v="-1" aria-label="Anterior">‹</button><span class="t">' +
    (aMode === "mes" ? MS[dt.getMonth()] : fmt(ws) + " – " + fmt(addD(ws, 6))) +
    '</span><button class="chip" data-a="an" data-v="1" aria-label="Próximo">›</button></div>';
  if (aMode === "sem") {
    h += [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const k = addD(ws, i),
          s = stat(k);
        return (
          '<button class="li" style="gap:10px;padding:8px 14px" data-a="sw" data-v="' +
          k +
          '"><span class="mono lab" style="width:58px;flex:none;' +
          (k === TODAY ? "color:var(--brasa)" : "") +
          '">' +
          DN[D(k).getDay()].slice(0, 3) +
          " " +
          k.slice(8) +
          '</span><span style="flex:1;min-width:0;display:flex;align-items:center;gap:8px"><i style="width:10px;height:10px;border-radius:50%;flex:none;background:' +
          (s ? COL[s.w.col] || COL.g : "#4A545C") +
          '"></i>' +
          (s
            ? esc(s.w.name)
            : '<span style="color:var(--nevoa)">Descanso</span>') +
          '</span><span class="mono lab">' +
          (s ? s.st : "") +
          "</span></button>"
        );
      })
      .join("");
    return h;
  }
  if (aMode === "mes") {
    const gs = wkStart(iso(new Date(dt.getFullYear(), dt.getMonth(), 1)));
    let cells = "";
    for (let i = 0; i < 42; i++) {
      const k = addD(gs, i),
        dd = D(k);
      if (i >= 35 && dd.getMonth() !== dt.getMonth()) break;
      const s = stat(k);
      cells +=
        '<button class="cell' +
        (k === selD ? " on" : "") +
        (k === TODAY ? " hoje" : "") +
        (dd.getMonth() !== dt.getMonth() ? " out" : "") +
        '" data-a="sd" data-v="' +
        k +
        '" aria-label="' +
        fmt(k) +
        '"><span>' +
        dd.getDate() +
        "</span>" +
        (s
          ? s.pct >= 1
            ? '<b style="font-size:11px;color:' +
              (k === selD ? "#14181D" : COL[s.w.col] || COL.g) +
              '">✓</b>'
            : '<i style="background:' + (COL[s.w.col] || COL.g) + '"></i>'
          : '<i style="background:none"></i>') +
        "</button>";
    }
    h +=
      '<div class="cal">' +
      ["S", "T", "Q", "Q", "S", "S", "D"]
        .map(
          (x) =>
            '<span class="mono lab" style="text-align:center">' + x + "</span>",
        )
        .join("") +
      cells +
      "</div>";
  } else
    h +=
      '<div class="pills">' +
      [0, 1, 2, 3, 4, 5, 6]
        .map((i) => {
          const k = addD(ws, i),
            dd = D(k),
            s = stat(k);
          return (
            '<button class="pill' +
            (k === selD ? " on" : "") +
            '" data-a="sd" data-v="' +
            k +
            '" aria-label="' +
            fmt(k) +
            '"><small>' +
            IN[dd.getDay()] +
            '</small><span style="font-size:18px">' +
            dd.getDate() +
            '</span><i style="background:' +
            (s ? (k === selD ? "#14181D" : COL[s.w.col] || COL.g) : "none") +
            '"></i></button>'
          );
        })
        .join("") +
      "</div>";
  return h + dayCard(selD);
}
function treinos() {
  if (wOpen) {
    const w = WO(wOpen);
    if (w) return wDet(w);
    wOpen = null;
  }
  let h =
    '<div><div class="lab">Biblioteca</div><h1>Treinos</h1></div><div class="grid">';
  h += S.wk
    .map(
      (w) =>
        '<button class="tile" style="background:' +
        (COL[w.col] || COL.g) +
        ';color:#14181D;min-height:128px" data-a="wo" data-v="' +
        esc(w.id) +
        '"><div class="mono lab" style="color:#14181D">' +
        w.ex.length +
        ' exercícios</div><div class="t" style="font-size:20px">' +
        esc(w.name) +
        "</div></button>",
    )
    .join("");
  return (
    h +
    '<button class="tile" style="min-height:128px;align-items:center;justify-content:center;border:2px dashed #4A545C;background:none" data-a="wnew"><span class="big">+</span><span class="sub">Novo treino</span></button></div>'
  );
}
function wDet(w) {
  let h =
    '<div><button class="chip" data-a="wo" data-v="">← Treinos</button></div><div class="tile" style="background:' +
    (COL[w.col] || COL.g) +
    ';color:#14181D;min-height:0"><div class="mono lab" style="color:#14181D">' +
    w.ex.length +
    ' exercícios</div><div class="t" style="font-size:26px">' +
    esc(w.name) +
    "</div></div>";
  h +=
    '<button class="go" data-a="wgo" data-v="' +
    esc(w.id) +
    '">Iniciar treino hoje</button>';
  h +=
    w.ex
      .map((e) =>
        wEdit
          ? '<div class="li" style="flex-direction:column;align-items:stretch;padding:10px;gap:8px"><input class="fld" data-exn="' +
            esc(e.id) +
            '" value="' +
            esc(e.n) +
            '" maxlength="50" autocomplete="off" aria-label="Nome do exercício" style="height:44px"><div style="display:flex;align-items:center;justify-content:flex-end;gap:4px"><button style="width:44px" data-a="s-" data-v="' +
            esc(e.id) +
            '" aria-label="Menos séries">−</button><span class="mono" style="min-width:48px;text-align:center;font-size:13px">' +
            e.s +
            ' sér.</span><button style="width:44px" data-a="s+" data-v="' +
            esc(e.id) +
            '" aria-label="Mais séries">+</button><button data-a="rm" data-v="' +
            esc(e.id) +
            '" aria-label="Remover ' +
            esc(e.n) +
            '">✕</button></div></div>'
          : '<div class="li"><span style="flex:1;min-width:0">' +
            esc(e.n) +
            '</span><span class="mono lab" style="padding-right:10px">' +
            e.s +
            " × " +
            esc(e.r || "—") +
            "</span></div>",
      )
      .join("") || '<p class="empty">Nenhum exercício ainda.</p>';
  h +=
    '<button class="chip' +
    (wEdit ? " on" : "") +
    '" style="align-self:flex-start" data-a="wedit">' +
    (wEdit ? "Concluir edição" : "Editar treino") +
    "</button>";
  if (wEdit) {
    h +=
      '<div class="tile" style="min-height:0"><div class="t">Editar</div><input id="wn" class="fld" value="' +
      esc(w.name) +
      '" maxlength="40" aria-label="Nome do treino"><div style="display:flex;gap:10px">' +
      Object.keys(COL)
        .map(
          (k) =>
            '<button data-a="wcol" data-v="' +
            k +
            '" aria-label="Cor" style="width:44px;height:44px;border-radius:50%;background:' +
            COL[k] +
            ";" +
            (w.col === k
              ? "outline:3px solid var(--giz);outline-offset:2px"
              : "") +
            '"></button>',
        )
        .join("") +
      '</div><input id="wx" class="fld" placeholder="Novo exercício" maxlength="50" autocomplete="off"><input id="wr" class="fld" placeholder="Reps (ex.: 8–10)" maxlength="20" autocomplete="off"><button class="go" data-a="wadd">Adicionar exercício</button><button class="chip" data-a="wdel">' +
      (rdelAsk ? "Toque de novo para excluir" : "Excluir este treino") +
      "</button></div>";
  }
  return h;
}
function sessao() {
  const w = WO(sess);
  if (!w) {
    sess = null;
    return treinos();
  }
  const p = prog(TODAY, w);
  let h =
    '<div><button class="chip" data-a="tab" data-v="treinos">← Treinos</button></div><div><div class="lab">Treino de hoje</div><h1>' +
    esc(w.name) +
    "</h1></div>";
  if (!w.ex.length)
    return (
      h +
      '<p class="empty">Este treino ainda não tem exercícios. Adicione em Treinos, Editar.</p>'
    );
  if (!open || !w.ex.some((e) => e.id === open))
    open = (
      w.ex.find((e) => logsForDayEx(TODAY, e.id, w.id).length < e.s) || w.ex[0]
    ).id;
  h +=
    '<div class="bar"><i style="width:' +
    (p.tot ? (p.done / p.tot) * 100 : 0) +
    '%"></i></div>';
  if (rest)
    h +=
      '<div class="tile wide" style="flex-direction:row;align-items:center;justify-content:space-between"><div><div class="lab">Descanso</div><div class="big" id="tm">' +
      tmTxt() +
      '</div></div><div style="display:flex;gap:6px"><button class="chip" data-a="t-">−15</button><button class="chip" data-a="t+">+15</button><button class="chip" data-a="tx">Pular</button></div></div>';
  h +=
    '<div class="chips">' +
    w.ex
      .map(
        (e) =>
          '<button class="chip' +
          (e.id === open ? " on" : "") +
          '" data-a="open" data-v="' +
          esc(e.id) +
          '">' +
          esc(e.n) +
          " · " +
          Math.min(logsForDayEx(TODAY, e.id, w.id).length, e.s) +
          "/" +
          e.s +
          "</button>",
      )
      .join("") +
    "</div>";
  const e = ex_(open),
    t = logsForDayEx(TODAY, open, w.id),
    d = dr(open),
    l = lastBefore(open);
  h +=
    '<div class="card"><div class="row"><b style="font-size:22px">' +
    esc(e.n) +
    '</b><span class="mono lab" style="color:#4A545C">' +
    t.length +
    "/" +
    e.s +
    "</span></div>";
  if (e.r)
    h += '<div class="hint mono">Meta: ' + e.s + " × " + esc(e.r) + "</div>";
  if (l)
    h +=
      '<div class="hint mono">Última vez (' +
      fmt(l.d) +
      "): " +
      l.kg +
      " kg × " +
      l.r +
      "</div>";
  h +=
    '<button class="chip" data-a="stp" style="align-self:flex-start;font-size:13px;color:var(--giz)">passo ' +
    stp(open) +
    " kg</button>";
  if (t.length)
    h +=
      '<div class="sets mono">' +
      t
        .map(
          (s, i) =>
            '<div><span class="ok">✓ série ' +
            (i + 1) +
            "</span><span>" +
            s.kg +
            " kg × " +
            s.r +
            '</span><button data-a="del" data-v="' +
            esc(s.t) +
            '" aria-label="Apagar série">✕</button></div>',
        )
        .join("") +
      "</div>";
  h +=
    '<div style="display:flex;gap:10px"><div class="step mono"><button data-a="kg-" aria-label="Diminuir carga">−</button><div><input id="kgin" class="num mono" inputmode="decimal" value="' +
    esc(d.kg) +
    '" aria-label="Carga em kg"><small>kg</small></div><button data-a="kg+" aria-label="Aumentar carga">+</button></div><div class="step mono"><button data-a="r-" aria-label="Diminuir repetições">−</button><div><input id="rin" class="num mono" inputmode="numeric" value="' +
    esc(d.r) +
    '" aria-label="Repetições"><small>reps</small></div><button data-a="r+" aria-label="Aumentar repetições">+</button></div></div><button class="go" data-a="reg">Registrar série</button></div>';
  h +=
    '<div style="display:flex;gap:8px"><button class="chip" style="flex:1" data-a="prev">← Anterior</button><button class="chip" style="flex:1" data-a="next">Próximo →</button></div>';
  if (p.done >= p.tot)
    h +=
      '<p class="mono" style="color:var(--mare);margin:0">✓ Treino concluído</p>';
  h +=
    '<div class="lab">Descanso padrão</div><div class="chips">' +
    [60, 90, 120, 180]
      .map(
        (s) =>
          '<button class="chip' +
          (S.rest === s ? " on" : "") +
          '" data-a="rest" data-v="' +
          s +
          '">' +
          s +
          "s</button>",
      )
      .join("") +
    "</div>";
  return h;
}
function rotinas() {
  if (rtOpen) {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) return rotina(r);
    rtOpen = null;
  }
  let h =
    '<div><div class="lab">Aquecimento e mobilidade</div><h1>Rotinas</h1></div>';
  h += S.rt
    .map((r) => {
      const n = r.items.filter((i) => S.chk.on[i.id]).length,
        t = r.items.length;
      return (
        '<button class="tile" style="min-height:0" data-a="rt" data-v="' +
        esc(r.id) +
        '"><div class="row"><div class="t">' +
        esc(r.name) +
        '</div><span class="mono lab">' +
        n +
        "/" +
        t +
        '</span></div><div class="bar"><i style="width:' +
        (t ? (n / t) * 100 : 0) +
        '%;background:var(--mare)"></i></div></button>'
      );
    })
    .join("");
  return (
    h +
    '<div class="add"><input id="rn" placeholder="Nova rotina (ex.: Aquecimento)" maxlength="40" autocomplete="off"><button data-a="rnew">Criar</button></div>'
  );
}
function rotina(r) {
  const n = r.items.filter((i) => S.chk.on[i.id]).length,
    t = r.items.length;
  let h =
    '<div><button class="chip" data-a="rt" data-v="">← Rotinas</button></div><div class="row"><h1 style="margin:0">' +
    esc(r.name) +
    "</h1>" +
    (r.min
      ? '<span class="mono lab" style="color:var(--mare)">' +
        r.min +
        " min</span>"
      : "") +
    "</div>";
  h +=
    '<div><div class="row"><span class="big" style="color:var(--mare)">' +
    n +
    "/" +
    t +
    '</span><span class="sub" style="margin:0">exercícios concluídos</span></div><div class="bar" style="margin-top:10px"><i style="width:' +
    (t ? (n / t) * 100 : 0) +
    '%;background:var(--mare)"></i></div></div>';
  h += r.items
    .map((i) => {
      const on = !!S.chk.on[i.id];
      return (
        '<div class="li" style="align-items:flex-start;padding:12px 6px 12px 12px;gap:8px"><button data-a="tick" data-v="' +
        esc(i.id) +
        '" aria-label="Marcar ' +
        esc(i.n) +
        '" style="width:44px;height:44px;flex:none;border-radius:50%;border:2px solid ' +
        (on ? "var(--mare)" : "#4A545C") +
        ";background:" +
        (on ? "var(--mare)" : "none") +
        ';color:var(--ferro);font-size:18px;font-weight:700">' +
        (on ? "✓" : "") +
        '</button><div style="flex:1;min-width:0;padding-top:8px"><div class="t" style="' +
        (on ? "opacity:.55" : "") +
        '">' +
        esc(i.n) +
        "</div>" +
        (i.v
          ? '<div class="mono" style="color:var(--mare);font-size:14px;margin-top:4px">' +
            esc(i.v) +
            "</div>"
          : "") +
        (i.c ? '<div class="sub">' + esc(i.c) + "</div>" : "") +
        "</div>" +
        (rtEdit
          ? '<button data-a="ritem" data-v="' +
            esc(i.id) +
            '" aria-label="Remover ' +
            esc(i.n) +
            '" style="background:none;width:44px;height:44px;color:var(--nevoa)">✕</button>'
          : "") +
        "</div>"
      );
    })
    .join("");
  if (!t)
    h +=
      '<p class="empty">Nenhum exercício ainda. Toque em Editar para adicionar.</p>';
  h +=
    '<div style="display:flex;gap:8px"><button class="chip" style="flex:1" data-a="rreset">Reiniciar rotina</button><button class="chip' +
    (rtEdit ? " on" : "") +
    '" style="flex:1" data-a="redit">' +
    (rtEdit ? "Concluir edição" : "Editar") +
    "</button></div>";
  if (rtEdit)
    h +=
      '<div class="tile" style="min-height:0"><div class="t">Novo exercício</div><input id="in1" class="fld" placeholder="Nome" maxlength="50" autocomplete="off"><input id="in2" class="fld" placeholder="Volume (ex.: 2 × 10)" maxlength="30" autocomplete="off"><input id="in3" class="fld" placeholder="Dica rápida (opcional)" maxlength="90" autocomplete="off"><button class="go" data-a="radd">Adicionar</button><button class="chip" data-a="rdel">' +
      (rdelAsk ? "Toque de novo para excluir" : "Excluir esta rotina") +
      "</button></div>";
  return h;
}
function evo() {
  const id = getIdx(),
    ids = id.exIds;
  let h = '<div><div class="lab">Histórico</div><h1>Evolução</h1></div>';
  if (!ids.length)
    return (
      h +
      '<p class="empty">Registre suas primeiras séries em um treino e a evolução de cada exercício aparece aqui.</p>'
    );
  if (!evEx || !id.byEx.has(evEx)) evEx = ids[0];
  h +=
    '<div class="chips">' +
    ids
      .map(
        (eid) =>
          '<button class="chip' +
          (eid === evEx ? " on" : "") +
          '" data-a="ev" data-v="' +
          esc(eid) +
          '">' +
          esc(exLabel(eid)) +
          "</button>",
      )
      .join("") +
    "</div>";
  const L = id.byEx.get(evEx) || EMPTY,
    days = {};
  L.forEach((l) => {
    days[l.d] = Math.max(days[l.d] || 0, l.kg);
  });
  const ds = Object.keys(days).sort(),
    vals = ds.map((d) => days[d]);
  const best = L.reduce(
    (b, l) => (!b || l.kg > b.kg || (l.kg === b.kg && l.r > b.r) ? l : b),
    null,
  );
  const mx = Math.max(...vals),
    mn = Math.min(...vals),
    flat = mx === mn,
    sp = mx - mn;
  const pts = vals.map((v, i) => [
    vals.length > 1 ? 10 + (i * 280) / (vals.length - 1) : 150,
    flat ? 60 : 100 - ((v - mn) / sp) * 80,
  ]);
  h +=
    '<div class="tile"><div class="lab">Melhor série</div><div class="big" style="color:var(--brasa)">' +
    best.kg +
    '<small style="color:var(--giz)"> kg × ' +
    best.r +
    '</small></div><svg viewBox="0 0 300 120" width="100%" height="120" aria-hidden="true"><path d="M0 100H300M0 60H300M0 20H300" stroke="#14181D"/>' +
    (pts.length > 1
      ? '<polyline points="' +
        pts.map((q) => q.join(",")).join(" ") +
        '" fill="none" stroke="#FF5B1F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
      : "") +
    pts
      .map(
        (q) =>
          '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" fill="#FF5B1F"/>',
      )
      .join("") +
    "</svg></div>";
  h +=
    '<div class="sets mono">' +
    L.slice(-10)
      .reverse()
      .map(
        (l) =>
          '<div><span style="color:var(--nevoa)">' +
          fmt(l.d) +
          "</span><span>" +
          l.kg +
          " kg × " +
          l.r +
          "</span></div>",
      )
      .join("") +
    "</div>";
  return h;
}
function render(skipSave) {
  if (!skipSave) saveUi();
  const v = {
    inicio: inicio,
    agenda: agenda,
    treinos: treinos,
    sessao: sessao,
    rotinas: rotinas,
    evo: evo,
  };
  document.getElementById("app").innerHTML = v[tab]();
  document.getElementById("nav").innerHTML = [
    ["inicio", "Início"],
    ["agenda", "Agenda"],
    ["treinos", "Treinos"],
    ["rotinas", "Rotinas"],
    ["evo", "Evolução"],
  ]
    .map(
      (t) =>
        '<button class="' +
        (tab === t[0] || (t[0] === "treinos" && tab === "sessao") ? "on" : "") +
        '" data-a="tab" data-v="' +
        t[0] +
        '">' +
        t[1] +
        "</button>",
    )
    .join("");
  restoreUi();
  if (needChipScroll) {
    const ch = document.querySelector(".chips .chip.on");
    if (ch && tab === "sessao") {
      ch.scrollIntoView({ inline: "center", block: "nearest" });
      const p = ch.parentElement;
      if (p) ui.scrollX[tab + ":0"] = p.scrollLeft;
    }
    needChipScroll = false;
  }
  lastTab = tab;
  lastScope = formScope();
}

// Backup e peso corporal
function newRt() {
  const i = document.getElementById("rn"),
    v = i && i.value.trim();
  if (!v) {
    toast("Informe o nome da rotina.");
    return;
  }
  const id = "r" + nextTs();
  S.rt.push({ id: id, name: v, min: 0, items: [] });
  clearForm("rotinas", ["rn"]);
  rtOpen = id;
  rtEdit = true;
  save();
  render();
}
function addW() {
  const w = WO(wOpen);
  if (!w) return;
  const n = ((document.getElementById("wx") || {}).value || "").trim(),
    r = ((document.getElementById("wr") || {}).value || "").trim();
  if (!n) {
    toast("Informe o nome do exercício.");
    return;
  }
  const kn = norm(n);
  if (w.ex.some((e) => norm(e.n) === kn)) {
    toast("Esse exercício já está neste treino.");
    return;
  }
  const eid = findExIdByName(n) || newExId();
  if (!S.exNames[eid]) S.exNames[eid] = n;
  w.ex.push({ id: eid, n: n, s: 3, r: r });
  clearForm("w:" + wOpen, ["wx", "wr"]);
  save();
  render();
}
function bkMsg(t) {
  ui.bkMsg = t;
  const m = document.getElementById("bkm");
  if (m) m.textContent = t;
}
function backupOut() {
  const t = JSON.stringify(S),
    a = document.getElementById("bk");
  ui.bkVal = t;
  ui.bkOpen = true;
  if (a) {
    a.value = t;
    a.select();
  }
  try {
    navigator.clipboard.writeText(t).then(
      () => bkMsg("Backup copiado. Cole em Notas ou WhatsApp para guardar."),
      () => bkMsg("Copie o texto acima e guarde em Notas ou WhatsApp."),
    );
  } catch (e) {
    bkMsg("Copie o texto acima e guarde em Notas ou WhatsApp.");
  }
}
function validBackup(o) {
  if (!isObj(o) || !Array.isArray(o.logs)) return false;
  for (const l of o.logs) {
    if (
      !isObj(l) ||
      typeof l.d !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(l.d) ||
      typeof l.ex !== "string" ||
      !l.ex.trim() ||
      typeof l.kg !== "number" ||
      !isFinite(l.kg) ||
      l.kg < 0 ||
      typeof l.r !== "number" ||
      !isFinite(l.r) ||
      l.r < 1
    )
      return false;
    if ("exId" in l && typeof l.exId !== "string") return false;
    if ("wId" in l && l.wId !== null && typeof l.wId !== "string") return false;
  }
  if (
    "bw" in o &&
    (!Array.isArray(o.bw) ||
      !o.bw.every(
        (b) =>
          isObj(b) &&
          typeof b.d === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(b.d) &&
          typeof b.kg === "number" &&
          isFinite(b.kg),
      ))
  )
    return false;
  if (
    "wk" in o &&
    (!Array.isArray(o.wk) ||
      !o.wk.every(
        (w) =>
          isObj(w) &&
          typeof w.id === "string" &&
          typeof w.name === "string" &&
          Array.isArray(w.ex) &&
          w.ex.every((e) => isObj(e) && typeof e.n === "string"),
      ))
  )
    return false;
  if (
    "rt" in o &&
    (!Array.isArray(o.rt) ||
      !o.rt.every(
        (r) =>
          isObj(r) &&
          typeof r.id === "string" &&
          typeof r.name === "string" &&
          Array.isArray(r.items) &&
          r.items.every(
            (i) =>
              isObj(i) && typeof i.id === "string" && typeof i.n === "string",
          ),
      ))
  )
    return false;
  if ("sched" in o && !isObj(o.sched)) return false;
  if ("weekly" in o && !isObj(o.weekly)) return false;
  if ("step" in o && !isObj(o.step)) return false;
  if ("exNames" in o && !isObj(o.exNames)) return false;
  return true;
}
function backupIn() {
  const a = document.getElementById("bk");
  try {
    const o = JSON.parse(a ? a.value : ui.bkVal);
    if (!validBackup(o)) throw 0;
    try {
      localStorage.setItem(BAK_KEY, JSON.stringify(S));
    } catch (e) {}
    S = o;
    fix();
    sess = null;
    open = null;
    wOpen = null;
    wEdit = false;
    rtOpen = null;
    rtEdit = false;
    rdelAsk = false;
    evEx = null;
    rest = null;
    pick = false;
    draft = {};
    selD = TODAY;
    ui = { bkOpen: false, bkVal: "", bkMsg: "", forms: {}, scrollX: {} };
    const ok = save();
    tab = "inicio";
    render(true);
    if (ok) toast("Backup restaurado com sucesso.");
  } catch (e) {
    bkMsg("Backup inválido. Cole o texto completo gerado pelo app.");
  }
}
function backupShare() {
  const t = JSON.stringify(S);
  if (navigator.share) {
    navigator.share({ title: "Backup Lastro", text: t }).catch(() => {});
  } else bkMsg("Este navegador não tem compartilhamento. Use Gerar backup.");
}
function addBw() {
  syncDate();
  const i = document.getElementById("bw"),
    v = i && parseNum(i.value);
  if (v === null || v < 20 || v > 400) {
    toast("Informe um peso válido entre 20 e 400 kg.");
    return;
  }
  S.bw = S.bw.filter((b) => b.d !== TODAY);
  S.bw.push({ d: TODAY, kg: Math.round(v * 10) / 10 });
  clearForm("inicio", ["bw"]);
  save();
  render();
}

// Timer e eventos globais
setInterval(() => {
  if (!rest) return;
  const el = document.getElementById("tm");
  if (el) el.textContent = tmTxt();
  if (!rest.done && rest.end <= Date.now()) {
    rest.done = true;
    beep();
    try {
      navigator.vibrate && navigator.vibrate([200, 100, 200]);
    } catch (e) {}
  }
}, 250);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && syncDate()) render();
});
window.addEventListener("pageshow", () => {
  if (syncDate()) render();
});
document.addEventListener(
  "toggle",
  (e) => {
    if (e.target && e.target.id === "bkd") ui.bkOpen = e.target.open;
  },
  true,
);
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  syncDate();
  const a = b.dataset.a,
    v = b.dataset.v;
  if (a !== "rdel" && a !== "wdel") rdelAsk = false;
  if (a === "tab") {
    tab = v;
    pick = false;
  } else if (a === "am") {
    aMode = v;
    pick = false;
  } else if (a === "ahoje") {
    selD = TODAY;
    pick = false;
  } else if (a === "an") {
    const n = Number(v);
    selD =
      aMode === "mes"
        ? iso(new Date(D(selD).getFullYear(), D(selD).getMonth() + n, 1))
        : addD(selD, 7 * n);
    pick = false;
  } else if (a === "sd") {
    selD = v;
    pick = false;
  } else if (a === "sw") {
    selD = v;
    aMode = "dia";
    pick = false;
  } else if (a === "sw2") {
    selD = v;
    aMode = "dia";
    pick = false;
    tab = "agenda";
  } else if (a === "pk") pick = !pick;
  else if (a === "rep") rep = !rep;
  else if (a === "pset") {
    const wd = D(selD).getDay();
    if (rep) {
      if (v) S.weekly[wd] = v;
      else delete S.weekly[wd];
      delete S.sched[selD];
    } else S.sched[selD] = v || null;
    pick = false;
    save();
  } else if (a === "wo") {
    wOpen = v || null;
    wEdit = false;
  } else if (a === "wnew") {
    const id = "w" + nextTs();
    S.wk.push({ id: id, name: "Novo treino", col: "o", ex: [] });
    wOpen = id;
    wEdit = true;
    save();
  } else if (a === "wgo") {
    sess = v;
    if (S.weekly[WD] !== v) S.sched[TODAY] = v;
    else delete S.sched[TODAY];
    tab = "sessao";
    open = null;
    needChipScroll = true;
    save();
  } else if (a === "wedit") wEdit = !wEdit;
  else if (a === "wcol") {
    const w = WO(wOpen);
    if (w && v in COL) {
      w.col = v;
      save();
    }
  } else if (a === "wadd") {
    addW();
    return;
  } else if (a === "wdel") {
    if (!rdelAsk) {
      rdelAsk = true;
    } else {
      delete ui.forms["w:" + wOpen];
      S.wk = S.wk.filter((x) => x.id !== wOpen);
      for (const k in S.weekly) if (S.weekly[k] === wOpen) delete S.weekly[k];
      for (const k in S.sched) if (S.sched[k] === wOpen) delete S.sched[k];
      wOpen = null;
      wEdit = false;
      rdelAsk = false;
      save();
    }
  } else if (a === "s+" || a === "s-") {
    const w = WO(wOpen),
      x = w && w.ex.find((y) => y.id === v);
    if (x) {
      x.s = Math.min(8, Math.max(1, x.s + (a === "s+" ? 1 : -1)));
      save();
    }
  } else if (a === "rm") {
    const w = WO(wOpen);
    if (w) {
      w.ex = w.ex.filter((y) => y.id !== v);
      save();
    }
  } else if (a === "open") {
    open = v;
    needChipScroll = true;
  } else if (a === "kg+" || a === "kg-") {
    const d = dr(open),
      cur = parseNum(d.kg),
      base = cur === null ? 0 : cur;
    d.kg = Math.max(
      0,
      Math.round((base + (a === "kg+" ? stp(open) : -stp(open))) * 10) / 10,
    );
  } else if (a === "r+" || a === "r-") {
    const d = dr(open),
      cur = parseNum(d.r),
      base = cur === null ? 1 : Math.round(cur);
    d.r = Math.max(1, base + (a === "r+" ? 1 : -1));
  } else if (a === "reg") {
    const exObj = ex_(open);
    if (!exObj) return;
    const d = dr(open),
      kgIn = document.getElementById("kgin"),
      rIn = document.getElementById("rin"),
      kg = parseNum(kgIn ? kgIn.value : d.kg),
      r = parseNum(rIn ? rIn.value : d.r);
    if (kg === null || kg < 0 || r === null || r < 1) {
      toast("Preencha carga (≥ 0) e repetições (≥ 1).");
      return;
    }
    d.kg = kg;
    d.r = Math.round(r);
    const w = WO(sess);
    S.logs.push({
      d: TODAY,
      wId: sess,
      exId: exObj.id,
      ex: exObj.n,
      kg: d.kg,
      r: d.r,
      t: nextTs(),
    });
    markDirty();
    save();
    rest = { end: Date.now() + S.rest * 1000, done: false };
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
    } catch (x) {}
    if (w && logsForDayEx(TODAY, exObj.id, w.id).length >= exObj.s) {
      const nxEx = w.ex.find(
        (y) => logsForDayEx(TODAY, y.id, w.id).length < y.s,
      );
      if (nxEx) {
        open = nxEx.id;
        needChipScroll = true;
      }
    }
  } else if (a === "del") {
    S.logs = S.logs.filter((l) => String(l.t) !== v);
    markDirty();
    save();
  } else if (a === "t-" || a === "t+") {
    if (rest) {
      rest.end += a === "t+" ? 15000 : -15000;
      rest.done = rest.end <= Date.now();
    }
  } else if (a === "tx") rest = null;
  else if (a === "stp") {
    const c = [0.5, 1, 2.5],
      i = c.indexOf(stp(open));
    S.step[open] = c[(i + 1) % 3];
    save();
  } else if (a === "prev" || a === "next") {
    const w = WO(sess),
      L = w ? w.ex : [],
      i = L.findIndex((y) => y.id === open);
    if (L.length) {
      open = L[(i + (a === "next" ? 1 : -1) + L.length) % L.length].id;
      needChipScroll = true;
    }
  } else if (a === "rest") {
    S.rest = Number(v);
    save();
  } else if (a === "bw") {
    addBw();
    return;
  } else if (a === "bkx") {
    backupOut();
    return;
  } else if (a === "bks") {
    backupShare();
    return;
  } else if (a === "bki") {
    backupIn();
    return;
  } else if (a === "ev") evEx = v;
  else if (a === "rt") {
    rtOpen = v || null;
    rtEdit = false;
  } else if (a === "tick") {
    if (S.chk.on[v]) delete S.chk.on[v];
    else S.chk.on[v] = true;
    save();
  } else if (a === "rreset") {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) {
      r.items.forEach((i) => {
        delete S.chk.on[i.id];
      });
      save();
    }
  } else if (a === "redit") rtEdit = !rtEdit;
  else if (a === "ritem") {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) {
      r.items = r.items.filter((i) => i.id !== v);
      delete S.chk.on[v];
      save();
    }
  } else if (a === "radd") {
    const r = S.rt.find((x) => x.id === rtOpen),
      g = (k) => ((document.getElementById(k) || {}).value || "").trim(),
      n = g("in1");
    if (!r || !n) {
      toast("Informe o nome do exercício.");
      return;
    }
    r.items.push({ id: "i" + nextTs(), n: n, v: g("in2"), c: g("in3") });
    clearForm("r:" + rtOpen, ["in1", "in2", "in3"]);
    save();
  } else if (a === "rnew") {
    newRt();
    return;
  } else if (a === "rdel") {
    if (!rdelAsk) {
      rdelAsk = true;
    } else {
      delete ui.forms["r:" + rtOpen];
      S.rt = S.rt.filter((x) => x.id !== rtOpen);
      rtOpen = null;
      rtEdit = false;
      rdelAsk = false;
      save();
    }
  }
  render();
});
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "kgin" || t.id === "rin") {
    const d = dr(open);
    if (t.id === "kgin") d.kg = t.value;
    else d.r = t.value;
  } else if (t.id === "wn") {
    const w = WO(wOpen);
    if (w) {
      w.name = t.value;
      save();
    }
  } else if (t.id === "bk") {
    ui.bkVal = t.value;
  } else if (t.dataset && t.dataset.exn) {
    const w = WO(wOpen),
      ex = w && w.ex.find((y) => y.id === t.dataset.exn),
      nm = t.value.trim();
    if (ex && nm) {
      ex.n = t.value;
      S.exNames[ex.id] = nm;
      save();
    }
  }
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.exn) {
    const w = WO(wOpen),
      ex = w && w.ex.find((y) => y.id === t.dataset.exn);
    if (!ex) return;
    const nm = t.value.trim();
    if (!nm) {
      t.value = ex.n;
      toast("O nome do exercício não pode ficar vazio.");
    } else {
      ex.n = nm;
      t.value = nm;
      S.exNames[ex.id] = nm;
      save();
      if (w.ex.some((y) => y.id !== ex.id && norm(y.n) === norm(nm)))
        toast("Atenção: há outro exercício com este nome neste treino.");
    }
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const t = e.target,
    id = t.id;
  if (id === "bw") addBw();
  else if (id === "rn") newRt();
  else if (id === "wx" || id === "wr") addW();
  else if (t.dataset && t.dataset.exn) t.blur();
});
render();
// PWA: pede ao navegador para não apagar os dados do app
try {
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
} catch (e) {}
// PWA: registra o service worker (modo offline). Só funciona em https.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("sw.js")
      .catch((err) =>
        console.error("[Lastro] Falha ao registrar service worker:", err),
      );
  });
}
