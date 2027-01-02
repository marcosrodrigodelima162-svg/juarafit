// Rede primeiro, para quem testa receber a versão nova; sem internet (ou com ela travada), usa o que está guardado.
const CACHE = 'juarafit-290';
const ESPERA = 4000; // rede travada: depois disso abre a cópia guardada
const BASE = ['jogo/', 'icone-192.png', 'manifest.json', 'mascote/ela/agacha-pe.png', 'mascote/ela/agacha-tira.webp', 'mascote/ela/abertura-1.webp', 'som/abertura-1.mp3', 'mascote/ela/surpreso.png'];
const MIDIA = /\/(voz|som|mascote|fotos|premios)\//;
const caixa = () => caches.open(CACHE);
const semBusca = (url) => url.split(/[?#]/)[0];
// o nome destes arquivos muda quando o conteúdo muda: a cópia guardada nunca fica velha
const fixo = (url) => url.includes('/_expo/static/') || url.includes('/abertura-'); // a da abertura leva o número no nome: mudou, troca o número

/** Guarda a página só depois do programa que ela pede: uma sem o outro não abre sem internet. */
async function guardarPagina(url, res) {
  const c = await caixa();
  const texto = await res.clone().text();
  const programas = [...texto.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => new URL(m[1], url)).filter((u) => u.origin === location.origin);
  for (const u of programas) {
    if (fixo(u.href) && (await c.match(u.href))) continue;
    const p = await fetch(u.href);
    if (!p.ok || /html/.test(p.headers.get('content-type'))) return;
    await c.put(u.href, p);
  }
  await c.put(semBusca(url), res);
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // já na primeira visita, o app fica guardado para abrir sem internet
  const inicio = new URL('./', location.href).href;
  e.waitUntil(
    Promise.all([
      fetch(inicio, { cache: 'no-cache' }).then((r) => r.ok && guardarPagina(inicio, r)),
      ...BASE.map((x) => fetch(x).then((r) => r.ok && caixa().then((c) => c.put(new URL(x, location.href).href, r)))),
    ]).catch(() => {}) // sem isso o app ainda funciona com internet
  );
});

/** Versões antigas saem. A voz e as imagens que já estavam no celular passam para a nova, para não baixar de novo. */
async function limparAntigas() {
  const nova = await caixa();
  for (const nome of await caches.keys()) {
    if (nome === CACHE || !/^juarafit-\d+$/.test(nome)) continue;
    const velha = await caches.open(nome);
    for (const r of await velha.keys()) {
      if (MIDIA.test(r.url) && !(await nova.match(r))) await nova.put(r, await velha.match(r));
    }
    await caches.delete(nome);
  }
}
self.addEventListener('activate', (e) => e.waitUntil(clients.claim().then(limparAntigas).catch(() => {})));

// tocou no lembrete: volta para o app aberto ou abre um novo, dizendo qual lembrete foi
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const tipo = e.notification.data && e.notification.data.tipo;
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((abertas) => {
      const aberta = abertas.find((c) => 'focus' in c);
      if (aberta) return aberta.focus().then((c) => c && c.postMessage({ lembrete: tipo }));
      return clients.openWindow(tipo ? './?lembrete=' + tipo : './');
    })
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (/^\/(termos|convite|presente|desafio|avaliar|loja)(\/|\.html|$)/.test(new URL(r.url).pathname)) return; // páginas à parte, fora do app
  if (new URL(r.url).pathname.includes('/video/')) return; // o vídeo vem em pedaços: o navegador cuida sozinho
  const pagina = r.mode === 'navigate';
  const guardado = async () => {
    const c = await caixa();
    return (await c.match(pagina ? semBusca(r.url) : r)) || (pagina ? c.match(new URL('./', location.href).href) : undefined);
  };
  const daRede = async () => {
    let res = await fetch(r);
    // no meio de uma troca de versão pode vir a página no lugar do programa: pede de novo, sem o que ficou guardado
    const trocado = (x) => r.destination === 'script' && /html/.test(x.headers.get('content-type'));
    if (trocado(res)) res = await fetch(r, { cache: 'reload' });
    if (res.status === 200 && !trocado(res)) {
      const copia = res.clone();
      e.waitUntil((pagina ? guardarPagina(r.url, copia) : caixa().then((c) => c.put(r, copia))).catch(() => {}));
    }
    return res;
  };
  e.respondWith(
    (async () => {
      if (fixo(r.url) && r.cache !== 'reload') {
        const c = await guardado();
        if (c) return c;
      }
      const rede = daRede();
      rede.catch(() => {});
      const demora = new Promise((ok) => setTimeout(ok, ESPERA));
      const primeiro = await Promise.race([rede.catch(() => null), demora]);
      return primeiro || (await guardado()) || rede;
    })()
  );
});
