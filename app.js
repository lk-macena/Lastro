// Configuração e dados padrão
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
  t: "#3DA0AB",
  l: "#C8E6A0",
  v: "#C9BBE3",
  m: "#E7A72C",
  g: "#F2E8D1",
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
const TPL = [
  [
    "Aquecimento",
    8,
    [
      [
        "Polichinelos",
        "2 × 30 s",
        "Ritmo leve para elevar a frequência cardíaca.",
      ],
      ["Rotação de ombros", "10 por lado", "Círculos amplos e controlados."],
      [
        "Agachamento sem carga",
        "2 × 10 repetições",
        "Costas neutras e joelhos alinhados com os pés.",
      ],
      [
        "Rotação de quadril",
        "10 por lado",
        "Movimento lento, sem forçar a amplitude.",
      ],
      ["Prancha", "2 × 20 s", "Abdômen firme e quadril alinhado."],
    ],
  ],
  [
    "Alongamento pós-treino",
    8,
    [
      [
        "Alongamento de peitoral",
        "30 s por lado",
        "Apoie o braço na parede e gire o tronco devagar.",
      ],
      [
        "Alongamento de quadríceps",
        "30 s por lado",
        "Quadril encaixado e joelhos próximos.",
      ],
      [
        "Alongamento de posterior",
        "30 s por lado",
        "Coluna longa, sem arredondar as costas.",
      ],
      [
        "Alongamento de glúteo",
        "30 s por lado",
        "Respiração lenta e profunda.",
      ],
      ["Postura da criança", "30 s", "Relaxe os ombros e solte o pescoço."],
    ],
  ],
];
// Carregamento e persistência dos dados
let S;
try {
  S = JSON.parse(localStorage.getItem(KEY)) || {};
} catch (e) {
  S = {};
}
if (!isObj(S)) S = {};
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
// Migração e normalização dos dados salvos
function fix() {
  const migrated = S.v !== 2;
  S.logs = Array.isArray(S.logs) ? S.logs : [];
  S.bw = Array.isArray(S.bw)
    ? S.bw
        .filter(
          (b) =>
            isObj(b) &&
            typeof b.d === "string" &&
            typeof b.kg === "number" &&
            isFinite(b.kg),
        )
        .sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0))
    : [];
  S.rh = isObj(S.rh) ? S.rh : {};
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
// Estado da navegação e da interface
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
  gm = null,
  gt = null,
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
      : tab === "rotinas" && !gm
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
  if (!isObj(S.chk) || S.chk.d !== TODAY) {
    S.chk = { d: TODAY, on: {} };
    save();
  }
  if (selD === prev) selD = TODAY;
  return true;
}
// Consultas e índices do histórico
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
const gtTxt = () => {
  const r = Math.max(0, Math.ceil((gt.end - Date.now()) / 1000));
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
const rDone = (r) => r.items.length > 0 && r.items.every((i) => S.chk.on[i.id]);
function rStreak(id) {
  let n = 0,
    k = TODAY,
    lim = 0;
  const has = (d) => isObj(S.rh) && isObj(S.rh[d]) && !!S.rh[d][id];
  if (!has(k)) k = addD(k, -1);
  while (has(k) && lim++ < 3650) {
    n++;
    k = addD(k, -1);
  }
  return n;
}
function rMark(r) {
  S.rh[TODAY] = isObj(S.rh[TODAY]) ? S.rh[TODAY] : {};
  if (rDone(r)) S.rh[TODAY][r.id] = true;
  else delete S.rh[TODAY][r.id];
}
const secsOf = (v) => {
  const m = /(\d+)\s*(?:s\b|seg)/i.exec(v || "");
  return m ? Number(m[1]) : 0;
};
// Renderização das telas
function inicio() {
  const w = wkFor(TODAY),
    s0 = stat(TODAY),
    pr = w ? s0.p : { done: 0, tot: 0 },
    pct = w ? s0.pct : 0,
    C = 201;
  const hr = now.getHours(),
    gr = hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite";
  const bw = S.bw.slice(-1)[0],
    idx0 = getIdx(),
    trained = idx0.days,
    ws = wkStart(TODAY);
  let streak = 0,
    nx = "",
    dots = "",
    plan = 0,
    did = 0;
  for (let i = 0; i < 7; i++) {
    const k = addD(ws, i),
      on = trained.has(k);
    if (on || wkFor(k)) plan++;
    if (on) did++;
  }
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
  const wp = plan ? Math.min(1, did / plan) : 0;
  const bs = S.bw.slice(-10);
  let sp = "";
  if (bs.length > 1) {
    const mn = Math.min(...bs.map((b) => b.kg)),
      mx = Math.max(...bs.map((b) => b.kg)),
      flat = mx === mn,
      sr = mx - mn;
    sp =
      '<svg viewBox="0 0 100 30" width="100%" height="30" aria-hidden="true"><polyline points="' +
      bs
        .map(
          (b, i) =>
            ((i * 100) / (bs.length - 1)).toFixed(1) +
            "," +
            (flat ? 15 : 26 - ((b.kg - mn) / sr) * 22).toFixed(1),
        )
        .join(" ") +
      '" fill="none" stroke="#3DA0AB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  const prs = [],
    cut = addD(TODAY, -14);
  idx0.byEx.forEach((L, eid) => {
    const rc = L.filter((l) => l.d >= cut),
      old = L.filter((l) => l.d < cut);
    if (!rc.length || !old.length) return;
    const rm = rc.reduce(
      (a, l) =>
        l.kg > a.kg ||
        (l.kg === a.kg && l.r > a.r) ||
        (l.kg === a.kg && l.r === a.r && l.d > a.d)
          ? l
          : a,
      rc[0],
    );
    const om = Math.max(...old.map((l) => l.kg));
    if (rm.kg > om)
      prs.push({ name: exLabel(eid), kg: rm.kg, r: rm.r, d: rm.d, from: om });
  });
  prs.sort((a, b) => b.d.localeCompare(a.d));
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
              (k === TODAY ? "#14181D" : COL[s.w.col] || COL.g) +
              '">✓</b>'
            : '<i style="background:' +
              (s ? (k === TODAY ? "#14181D" : COL[s.w.col] || COL.g) : "none") +
              '"></i>') +
          "</button>"
        );
      })
      .join("") +
    "</div>";
  if (w) {
    const pend = w.ex.filter(
      (e) => logsForDayEx(TODAY, e.id, w.id).length < e.s,
    );
    const lst =
      pend
        .slice(0, 3)
        .map(
          (e) =>
            '<div class="row" style="font-size:14px"><span>' +
            esc(e.n) +
            '</span><span class="mono">' +
            e.s +
            " × " +
            esc(e.r || "—") +
            "</span></div>",
        )
        .join("") +
      (pend.length > 3
        ? '<div style="font-size:13px;opacity:.7">+ ' +
          (pend.length - 3) +
          " exercícios</div>"
        : "");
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
      "%</text></svg></div>" +
      (lst
        ? '<div style="display:flex;flex-direction:column;gap:6px;border-top:1px solid rgba(20,24,29,.2);padding-top:10px"><div class="mono lab" style="color:#14181D;opacity:.7">Falta fazer</div>' +
          lst +
          "</div>"
        : '<div style="font-size:14px">Todos os exercícios feitos ✓</div>') +
      '<button class="go" style="background:#14181D;color:var(--giz)" data-a="wgo" data-v="' +
      esc(w.id) +
      '">' +
      (pct >= 1
        ? "Rever treino"
        : pr.done
          ? "Continuar treino"
          : "Iniciar treino") +
      "</button></div>";
  } else
    h +=
      '<div class="tile" style="min-height:0"><div class="lab">Hoje</div><div class="t" style="font-size:26px">Dia de descanso</div><div class="sub" style="margin:0">Próximo · ' +
      esc(nx || "nada agendado") +
      '</div><button class="chip" style="align-self:flex-start" data-a="tab" data-v="agenda">Abrir agenda</button></div>';
  h +=
    '<div class="grid"><div class="tile" style="min-height:0"><div class="lab">Meta da semana</div><div style="display:flex;align-items:center;gap:12px"><svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true" style="flex:none"><circle cx="40" cy="40" r="32" fill="none" stroke="#14181D" stroke-width="9"/><circle cx="40" cy="40" r="32" fill="none" stroke="#3DA0AB" stroke-width="9" stroke-linecap="round" stroke-dasharray="' +
    wp * C +
    " " +
    C +
    '" transform="rotate(-90 40 40)"/><text x="40" y="47" text-anchor="middle" font-size="22" font-family="DM Mono,monospace" fill="#F2E8D1">' +
    did +
    '</text></svg><div class="sub" style="margin:0">' +
    did +
    " de " +
    plan +
    ' treinos</div></div><div class="sub" style="margin:0">' +
    streak +
    (streak === 1 ? " semana seguida" : " semanas seguidas") +
    '</div></div><div class="tile" style="min-height:0"><div class="lab">Peso corporal</div><div class="big">' +
    (bw ? bw.kg : "—") +
    " <small>kg</small></div>" +
    sp +
    '<div class="add" style="gap:6px"><input id="bw" inputmode="decimal" placeholder="kg" aria-label="Peso em kg" style="height:44px;padding:0 10px"><button data-a="bw" style="height:44px;padding:0 12px">OK</button></div></div>';
  if (prs.length)
    h +=
      '<div class="tile wide"><div class="lab">Recordes recentes</div>' +
      prs
        .slice(0, 2)
        .map(
          (p) =>
            '<div class="row"><div class="t">' +
            esc(p.name) +
            '</div><div class="mono" style="color:var(--brasa)">' +
            p.kg +
            " kg × " +
            p.r +
            '</div></div><div class="sub" style="margin:-6px 0 0">antes ' +
            p.from +
            " kg · " +
            fmt(p.d) +
            "</div>",
        )
        .join("") +
      "</div>";
  if (r0)
    h +=
      '<button class="tile wide" style="min-height:0" data-a="tab" data-v="rotinas"><div class="row"><div class="t">Mobilidade de hoje</div><span class="mono lab">' +
      rn +
      "/" +
      rt_ +
      '</span></div><div class="bar"><i style="width:' +
      (rt_ ? (rn / rt_) * 100 : 0) +
      '%;background:var(--mare2)"></i></div></button>';
  h +=
    '<div class="tile wide"><div class="lab">Constância · 12 semanas</div><svg viewBox="0 0 316 106" width="100%" aria-hidden="true">' +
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
      (w, i) =>
        '<button class="tile" style="background:' +
        (COL[w.col] || COL.g) +
        ';color:#14181D;min-height:150px" data-a="wo" data-v="' +
        esc(w.id) +
        '"><div class="row"><span class="mono lab" style="color:#14181D">' +
        w.ex.length +
        ' exerc.</span><span class="big" style="color:#14181D;opacity:.35">' +
        pad(i + 1) +
        '</span></div><div class="t" style="font-size:20px">' +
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
    ';color:#14181D;min-height:0"><div class="row"><span class="mono lab" style="color:#14181D">' +
    w.ex.length +
    ' exercícios</span><span class="big" style="color:#14181D;opacity:.35">' +
    pad(S.wk.indexOf(w) + 1) +
    '</span></div><div class="t" style="font-size:26px">' +
    esc(w.name) +
    "</div></div>";
  h +=
    '<button class="go" data-a="wgo" data-v="' +
    esc(w.id) +
    '">Iniciar treino hoje</button>';
  if (!wEdit)
    h +=
      w.ex
        .map(
          (e) =>
            '<div class="li" style="padding-right:16px"><span style="flex:1;min-width:0">' +
            esc(e.n) +
            '</span><span class="mono" style="font-size:13px;color:var(--nevoa)">' +
            e.s +
            " × " +
            esc(e.r || "—") +
            "</span></div>",
        )
        .join("") || '<p class="empty">Nenhum exercício ainda.</p>';
  else
    h +=
      w.ex
        .map(
          (e, i) =>
            '<div class="tile" style="min-height:0;gap:8px;padding:12px"><div style="display:flex;gap:6px;align-items:center"><input class="fld" data-exn="' +
            esc(e.id) +
            '" value="' +
            esc(e.n) +
            '" maxlength="50" autocomplete="off" aria-label="Nome do exercício" style="flex:1;height:44px"><button data-a="rm" data-v="' +
            esc(e.id) +
            '" aria-label="Remover ' +
            esc(e.n) +
            '" style="background:none;width:44px;height:44px;color:var(--nevoa);font-size:18px;flex:none">✕</button></div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><button class="chip" style="width:44px;padding:0' +
            (i === 0 ? ";opacity:.35" : "") +
            '" data-a="mu" data-v="' +
            esc(e.id) +
            '" aria-label="Subir">↑</button><button class="chip" style="width:44px;padding:0' +
            (i === w.ex.length - 1 ? ";opacity:.35" : "") +
            '" data-a="md" data-v="' +
            esc(e.id) +
            '" aria-label="Descer">↓</button><button class="chip" style="width:44px;padding:0" data-a="s-" data-v="' +
            esc(e.id) +
            '" aria-label="Menos séries">−</button><span class="mono" style="min-width:48px;text-align:center;font-size:13px">' +
            e.s +
            ' sér.</span><button class="chip" style="width:44px;padding:0" data-a="s+" data-v="' +
            esc(e.id) +
            '" aria-label="Mais séries">+</button><input class="fld" data-rp="' +
            esc(e.id) +
            '" value="' +
            esc(e.r || "") +
            '" placeholder="reps" maxlength="20" aria-label="Repetições de ' +
            esc(e.n) +
            '" style="flex:1;min-width:84px;height:44px"></div></div>',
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
      '" maxlength="40" aria-label="Nome do treino"><div style="display:flex;gap:10px;flex-wrap:wrap">' +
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
  h +=
    '<div class="hint mono">Meta: ' +
    e.s +
    ' × <input id="mrp" value="' +
    esc(e.r || "") +
    '" placeholder="reps" maxlength="20" aria-label="Meta de repetições" style="width:120px;background:none;border:0;border-bottom:1px dashed #4A545C;color:var(--ferro);font-family:inherit;font-size:16px;padding:4px 0"></div>';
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
  if (gm) return guiado();
  if (rtOpen) {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) return rotina(r);
    rtOpen = null;
  }
  const CC = ["t", "m", "l", "v", "o"];
  let h =
    '<div><div class="lab">Aquecimento e mobilidade</div><h1>Rotinas</h1></div><div class="grid">';
  h +=
    S.rt
      .map((r, i) => {
        const n = r.items.filter((x) => S.chk.on[x.id]).length,
          t = r.items.length,
          sk = rStreak(r.id);
        return (
          '<button class="tile" style="background:' +
          COL[CC[i % 5]] +
          ';color:#14181D;min-height:150px" data-a="rt" data-v="' +
          esc(r.id) +
          '"><div class="row"><span class="mono lab" style="color:#14181D">' +
          (r.min ? r.min + " min" : t + " itens") +
          '</span><span class="big" style="color:#14181D;opacity:.35">' +
          pad(i + 1) +
          '</span></div><div><div class="t" style="font-size:20px">' +
          esc(r.name) +
          '</div><div style="font-size:13px;margin-top:6px">' +
          n +
          "/" +
          t +
          " hoje" +
          (sk ? " · " + sk + (sk === 1 ? " dia" : " dias") + " seguidos" : "") +
          "</div></div></button>"
        );
      })
      .join("") + "</div>";
  const sug = TPL.filter((t) => !S.rt.some((r) => norm(r.name) === norm(t[0])));
  if (sug.length)
    h +=
      '<div class="lab">Sugestões</div><div class="chips">' +
      sug
        .map(
          (t) =>
            '<button class="chip" data-a="rtpl" data-v="' +
            esc(t[0]) +
            '">+ ' +
            esc(t[0]) +
            "</button>",
        )
        .join("") +
      "</div>";
  return (
    h +
    '<div class="add"><input id="rn" placeholder="Nova rotina (ex.: Ombros)" maxlength="40" autocomplete="off"><button data-a="rnew">Criar</button></div>'
  );
}
function rotina(r) {
  const n = r.items.filter((i) => S.chk.on[i.id]).length,
    t = r.items.length,
    sk = rStreak(r.id);
  let h =
    '<div><button class="chip" data-a="rt" data-v="">← Rotinas</button></div><div class="tile" style="background:' +
    COL.t +
    ';color:#14181D;min-height:0"><div class="row"><span class="mono lab" style="color:#14181D">' +
    (r.min ? r.min + " min · " : "") +
    t +
    " exercícios</span>" +
    (sk
      ? '<span class="mono lab" style="color:#14181D">' +
        sk +
        (sk === 1 ? " dia" : " dias") +
        " seguidos</span>"
      : "") +
    '</div><div class="t" style="font-size:26px">' +
    esc(r.name) +
    '</div><div class="bar" style="background:rgba(20,24,29,.2)"><i style="width:' +
    (t ? (n / t) * 100 : 0) +
    '%;background:#14181D"></i></div><div style="font-size:14px">' +
    n +
    "/" +
    t +
    " concluídos hoje</div></div>";
  if (t)
    h +=
      '<button class="go" data-a="gstart" data-v="' +
      esc(r.id) +
      '">' +
      (n && n < t ? "Continuar rotina guiada" : "Iniciar rotina guiada") +
      "</button>";
  h += r.items
    .map((i, idx) => {
      const on = !!S.chk.on[i.id];
      return (
        '<div class="li" style="align-items:flex-start;padding:12px 6px 12px 12px;gap:8px"><button data-a="tick" data-v="' +
        esc(i.id) +
        '" aria-label="Marcar ' +
        esc(i.n) +
        '" style="width:44px;height:44px;flex:none;border-radius:50%;border:2px solid ' +
        (on ? "var(--mare2)" : "#4A545C") +
        ";background:" +
        (on ? "var(--mare2)" : "none") +
        ';color:var(--ferro);font-size:18px;font-weight:700">' +
        (on ? "✓" : "") +
        '</button><div style="flex:1;min-width:0;padding-top:8px"><div class="t" style="' +
        (on ? "opacity:.55" : "") +
        '">' +
        esc(i.n) +
        "</div>" +
        (rtEdit
          ? '<input class="fld" data-iv="' +
            esc(i.id) +
            '" value="' +
            esc(i.v || "") +
            '" placeholder="Volume (ex.: 2 × 10)" maxlength="30" aria-label="Volume" style="height:44px;margin-top:6px">'
          : i.v
            ? '<div class="mono" style="color:var(--mare);font-size:14px;margin-top:4px">' +
              esc(i.v) +
              "</div>"
            : "") +
        (i.c ? '<div class="sub">' + esc(i.c) + "</div>" : "") +
        (rtEdit
          ? '<div style="display:flex;gap:6px;margin-top:8px"><button class="chip" style="width:44px;padding:0' +
            (idx === 0 ? ";opacity:.35" : "") +
            '" data-a="iu" data-v="' +
            esc(i.id) +
            '" aria-label="Subir">↑</button><button class="chip" style="width:44px;padding:0' +
            (idx === t - 1 ? ";opacity:.35" : "") +
            '" data-a="id" data-v="' +
            esc(i.id) +
            '" aria-label="Descer">↓</button><button class="chip" style="width:44px;padding:0" data-a="ritem" data-v="' +
            esc(i.id) +
            '" aria-label="Remover ' +
            esc(i.n) +
            '">✕</button></div>'
          : "") +
        "</div></div>"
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
function guiado() {
  const r = S.rt.find((x) => x.id === gm.r);
  if (!r) {
    gm = null;
    return rotinas();
  }
  const t = r.items.length,
    it = r.items[gm.i];
  let h =
    '<div class="row" style="align-items:center"><button class="chip" data-a="gx">Sair</button><span class="mono lab">' +
    esc(r.name) +
    "</span></div>";
  if (!it) {
    h +=
      '<div class="tile" style="background:' +
      COL.t +
      ';color:#14181D;min-height:0"><div class="t" style="font-size:28px">Rotina concluída ✓</div><div style="font-size:14px">' +
      r.items.filter((x) => S.chk.on[x.id]).length +
      " de " +
      t +
      ' exercícios feitos.</div></div><button class="go" data-a="gx">Voltar às rotinas</button>';
    return h;
  }
  const sc = secsOf(it.v);
  h +=
    '<div class="bar"><i style="width:' +
    (t ? (gm.i / t) * 100 : 0) +
    '%;background:var(--mare2)"></i></div><div class="lab">Exercício ' +
    (gm.i + 1) +
    " de " +
    t +
    "</div>";
  h +=
    '<div class="tile" style="background:' +
    COL.t +
    ';color:#14181D;min-height:240px;justify-content:center;gap:14px"><div class="t" style="font-size:30px;line-height:1.05">' +
    esc(it.n) +
    "</div>" +
    (it.v
      ? '<div class="mono" style="font-size:22px">' + esc(it.v) + "</div>"
      : "") +
    (it.c
      ? '<div style="font-size:16px;line-height:1.4">' + esc(it.c) + "</div>"
      : "") +
    "</div>";
  if (sc)
    h +=
      '<div class="tile wide" style="flex-direction:row;align-items:center;justify-content:space-between;min-height:0"><div class="big" id="gt">' +
      (gt ? gtTxt() : Math.floor(sc / 60) + ":" + pad(sc % 60)) +
      '</div><button class="chip" data-a="gtimer" data-v="' +
      sc +
      '">' +
      (gt ? "Reiniciar" : "Iniciar " + sc + " s") +
      "</button></div>";
  h +=
    '<button class="go" data-a="gnext">' +
    (gm.i === t - 1 ? "Concluir rotina" : "Concluir e próximo") +
    '</button><div style="display:flex;gap:8px"><button class="chip" style="flex:1" data-a="gprev">← Anterior</button><button class="chip" style="flex:1" data-a="gskip">Pular →</button></div>';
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
const IC = {
  inicio: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  agenda:
    '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  treinos: '<path d="M6 8v8M3.5 10v4M18 8v8M20.5 10v4M6 12h12"/>',
  rotinas:
    '<circle cx="12" cy="5" r="2"/><path d="M12 8v6M6 11l6-1.5L18 11M9 21l3-7 3 7"/>',
  evo: '<path d="M5 20v-7M12 20V5M19 20v-9"/>',
};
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
  document.getElementById("nav").innerHTML =
    '<div class="pillnav">' +
    [
      ["inicio", "Início"],
      ["agenda", "Agenda"],
      ["treinos", "Treinos"],
      ["rotinas", "Rotinas"],
      ["evo", "Evolução"],
    ]
      .map((t) => {
        const on = tab === t[0] || (t[0] === "treinos" && tab === "sessao");
        return (
          '<button class="nb' +
          (on ? " on" : "") +
          '" data-a="tab" data-v="' +
          t[0] +
          '" aria-label="' +
          t[1] +
          '"' +
          (on ? ' aria-current="page"' : "") +
          '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          IC[t[0]] +
          "</svg>" +
          (on ? "<span>" + t[1] + "</span>" : "") +
          "</button>"
        );
      })
      .join("") +
    "</div>";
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
// Ações da interface e operações de backup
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
  if ("rh" in o && !isObj(o.rh)) return false;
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
    gm = null;
    gt = null;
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
  S.bw.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  clearForm("inicio", ["bw"]);
  save();
  render();
}
// Timers e eventos globais
setInterval(() => {
  if (rest) {
    const el = document.getElementById("tm");
    if (el) el.textContent = tmTxt();
    if (!rest.done && rest.end <= Date.now()) {
      rest.done = true;
      beep();
      try {
        navigator.vibrate && navigator.vibrate([200, 100, 200]);
      } catch (e) {}
    }
  }
  if (gt) {
    const el = document.getElementById("gt");
    if (el) el.textContent = gtTxt();
    if (!gt.done && gt.end <= Date.now()) {
      gt.done = true;
      beep();
    }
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
  } else if (a === "mu" || a === "md") {
    const w = WO(wOpen);
    if (w) {
      const i = w.ex.findIndex((y) => y.id === v),
        j = i + (a === "mu" ? -1 : 1);
      if (i >= 0 && j >= 0 && j < w.ex.length) {
        const t = w.ex[i];
        w.ex[i] = w.ex[j];
        w.ex[j] = t;
        save();
      }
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
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) rMark(r);
    save();
  } else if (a === "iu" || a === "id") {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) {
      const i = r.items.findIndex((y) => y.id === v),
        j = i + (a === "iu" ? -1 : 1);
      if (i >= 0 && j >= 0 && j < r.items.length) {
        const t = r.items[i];
        r.items[i] = r.items[j];
        r.items[j] = t;
        save();
      }
    }
  } else if (a === "rtpl") {
    const t = TPL.find((x) => x[0] === v);
    if (t) {
      const id = "r" + nextTs();
      S.rt.push({
        id: id,
        name: t[0],
        min: t[1],
        items: t[2].map((x) => ({
          id: "i" + nextTs(),
          n: x[0],
          v: x[1],
          c: x[2],
        })),
      });
      save();
    }
  } else if (a === "gstart") {
    const r = S.rt.find((x) => x.id === v);
    if (r) {
      const k = r.items.findIndex((y) => !S.chk.on[y.id]);
      gm = { r: v, i: k < 0 ? 0 : k };
      gt = null;
      rtOpen = null;
    }
  } else if (a === "gnext") {
    const r = S.rt.find((x) => x.id === gm.r);
    if (r && r.items[gm.i]) {
      S.chk.on[r.items[gm.i].id] = true;
      rMark(r);
      save();
    }
    gm.i++;
    gt = null;
  } else if (a === "gskip") {
    const r = S.rt.find((x) => x.id === gm.r);
    gm.i = Math.min(gm.i + 1, r ? r.items.length : 0);
    gt = null;
  } else if (a === "gprev") {
    gm.i = Math.max(0, gm.i - 1);
    gt = null;
  } else if (a === "gx") {
    gm = null;
    gt = null;
  } else if (a === "gtimer") {
    gt = { end: Date.now() + Number(v) * 1000, done: false };
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
    } catch (x) {}
  } else if (a === "rreset") {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) {
      r.items.forEach((i) => {
        delete S.chk.on[i.id];
      });
      rMark(r);
      save();
    }
  } else if (a === "redit") rtEdit = !rtEdit;
  else if (a === "ritem") {
    const r = S.rt.find((x) => x.id === rtOpen);
    if (r) {
      r.items = r.items.filter((i) => i.id !== v);
      delete S.chk.on[v];
      rMark(r);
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
    rMark(r);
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
      for (const k in S.rh) if (isObj(S.rh[k])) delete S.rh[k][rtOpen];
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
  } else if (t.id === "mrp") {
    const x = ex_(open);
    if (x) {
      x.r = t.value;
      save();
    }
  } else if (t.dataset && t.dataset.exn) {
    const w = WO(wOpen),
      ex = w && w.ex.find((y) => y.id === t.dataset.exn),
      nm = t.value.trim();
    if (ex && nm) {
      ex.n = t.value;
      S.exNames[ex.id] = nm;
      save();
    }
  } else if (t.dataset && t.dataset.rp !== undefined) {
    const w = WO(wOpen),
      x = w && w.ex.find((y) => y.id === t.dataset.rp);
    if (x) {
      x.r = t.value;
      save();
    }
  } else if (t.dataset && t.dataset.iv !== undefined) {
    const r = S.rt.find((y) => y.id === rtOpen),
      x = r && r.items.find((y) => y.id === t.dataset.iv);
    if (x) {
      x.v = t.value;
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
  else if (id === "mrp" || (t.dataset && t.dataset.exn)) t.blur();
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
