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

async function fireStore(cfg, code) {
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const { getFirestore, doc, onSnapshot, runTransaction } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const db = getFirestore(initializeApp(cfg));
  const ref = doc(db, "partidas", code);
  return {
    mode: "online",
    sub(f) { return onSnapshot(ref, s => f(s.exists() ? s.data() : null), e => console.error(e)); },
    transact(fn) {
      return runTransaction(db, async tx => {
        const s = await tx.get(ref);
        tx.set(ref, fn(s.exists() ? s.data() : null));
      });
    }
  };
}

export async function makeStore(cfg, code, forceLocal) {
  if (forceLocal) return localStore(code);
  return fireStore(cfg, code);
}
