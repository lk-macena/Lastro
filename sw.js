// Service worker do Lastro: guarda o app no aparelho para abrir sem internet.
const V = "lastro-v6"; // mude este número a cada versão nova do app
const FONTS = "lastro-fonts"; // cache separado para as fontes do Google
const CORE = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
];
const ICONS = [
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/apple-touch-icon.png",
];
const TIMEOUT_MS = 2500; // desiste da rede lenta/travada e usa o cache

// 1) Instalação: guarda os arquivos essenciais e tenta guardar os ícones sem travar se algum faltar
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(V)
      .then(async (c) => {
        await c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })));
        const res = await Promise.allSettled(
          ICONS.map((u) => c.add(new Request(u, { cache: "reload" }))),
        );
        res.forEach((x, i) => {
          if (x.status === "rejected")
            console.warn(
              "[Lastro SW] Falha ao guardar ícone:",
              ICONS[i],
              x.reason,
            );
        });
      })
      .then(() => self.skipWaiting()),
  );
});

// 2) Ativação: apaga caches de versões antigas
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(
          ks.filter((k) => k !== V && k !== FONTS).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// 3) Cada pedido de rede passa por aqui
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;

  const url = new URL(r.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  const mesmaOrigem = url.origin === location.origin;

  if (mesmaOrigem) {
    // Arquivos do app: tenta a internet com limite de tempo; se falhar ou demorar, usa o guardado
    e.respondWith(
      (async () => {
        try {
          const opts =
            typeof AbortSignal !== "undefined" && AbortSignal.timeout
              ? { signal: AbortSignal.timeout(TIMEOUT_MS) }
              : undefined;
          const res = await fetch(r, opts);
          if (res.ok) {
            const copia = res.clone();
            caches
              .open(V)
              .then((c) => c.put(r, copia))
              .catch(() => {});
          }
          return res;
        } catch (err) {
          const m = await caches.match(r);
          if (m) return m;
          if (r.mode === "navigate") {
            return (
              (await caches.match("index.html")) ||
              (await caches.match("./")) ||
              Response.error()
            );
          }
          return Response.error();
        }
      })(),
    );
  } else {
    // Fontes e outros arquivos de fora: usa o guardado na hora e atualiza em segundo plano
    const fontTask = caches.open(FONTS).then((c) =>
      c.match(r).then((m) => {
        const rede = fetch(r)
          .then((res) => {
            if (res.ok || res.type === "opaque") {
              return c
                .put(r, res.clone())
                .catch(() => {})
                .then(() => res);
            }
            return res;
          })
          .catch(() => m || Response.error());
        return { m, rede };
      }),
    );
    e.respondWith(fontTask.then(({ m, rede }) => m || rede));
    e.waitUntil(fontTask.then(({ rede }) => rede));
  }
});
