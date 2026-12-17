// Capa de datos: Firestore (online) o localStorage (modo local / pruebas)
const V = "10.12.2";
const LAT = +(new URLSearchParams(location.search).get("lat") || 0); // solo para pruebas: simula latencia de red

function localStore(code) {
  const k = "ap_game_" + code, subs = new Set();
  const read = () => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const notify = () => subs.forEach(f => f(read()));
  addEventListener("storage", e => { if (e.key === k) notify(); });
  return {
    mode: LAT ? "online" : "local",
    sub(f) { subs.add(f); setTimeout(() => f(read())); return () => subs.delete(f); },
    async transact(fn) { if (LAT) await new Promise(r => setTimeout(r, LAT)); const nd = fn(read()); localStorage.setItem(k, JSON.stringify(nd)); notify(); }
  };
}

// Compara dos estados y devuelve [ruta1, valor1, ruta2, valor2...] solo con lo que cambió (2 niveles: partida / jugadores)
export function diff(a, b, path, FP, del) {
  const out = [], isO = x => x && typeof x === "object" && !Array.isArray(x);
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const k of keys) {
    const x = a ? a[k] : undefined, y = b ? b[k] : undefined, p = [...path, k];
    if (JSON.stringify(x) === JSON.stringify(y)) continue;
    if (y === undefined) out.push(new FP(...p), del());
    else if (path.length < 2 && isO(x) && isO(y)) out.push(...diff(x, y, p, FP, del));
    else out.push(new FP(...p), y);
  }
  return out;
}

async function fireStore(cfg, code) {
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const { getFirestore, doc, onSnapshot, runTransaction, FieldPath, deleteField } = fs;
  const app = initializeApp(cfg);
  let db;
  try { // caché local: la partida aparece al instante al abrir la app y aguanta cortes breves de red
    const { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } = fs;
    db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  } catch (e) { console.warn("Sin caché local", e); db = getFirestore(app); }
  const ref = doc(db, "partidas", code);
  return {
    mode: "online",
    sub(f) { return onSnapshot(ref, s => f(s.exists() ? s.data() : null), e => console.error(e)); },
    transact(fn) {
      return runTransaction(db, async tx => {
        const s = await tx.get(ref);
        const before = s.exists() ? s.data() : null;
        const after = fn(before ? structuredClone(before) : null);
        if (!before) { tx.set(ref, after); return; }
        const args = diff(before, after, [], FieldPath, deleteField);
        if (args.length) tx.update(ref, ...args); // solo se envían los campos que cambian
      });
    }
  };
}

export async function makeStore(cfg, code, forceLocal) {
  if (forceLocal) return localStore(code);
  return fireStore(cfg, code);
}
