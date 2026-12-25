/* Mentés az eszközön (IndexedDB). A jelszó beállítása után minden rekord titkosítva tárolódik
   (AES-GCM; a kulcsot a jelszóból PBKDF2 védi). Semmi nem kerül ki az internetre. */
const Tarolo = (() => {
    const DB_NEV = 'ingas-asszisztens', ITER = 600000;
    let db = null, kulcs = null, zar = null, sor = Promise.resolve();
    const b64 = buf => { let s = ''; new Uint8Array(buf).forEach(b => s += String.fromCharCode(b)); return btoa(s); };
    const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

    function nyit() {
        return new Promise((ok, hiba) => {
            const r = indexedDB.open(DB_NEV, 1);
            r.onupgradeneeded = () => ['beallitasok', 'aktualis', 'alkalmak'].forEach(n => r.result.createObjectStore(n));
            r.onsuccess = () => ok(r.result);
            r.onerror = () => hiba(r.error);
        });
    }
    function muvelet(tarolok, mod, fn) {
        return new Promise((ok, hiba) => {
            const t = db.transaction(tarolok, mod);
            const r = fn(t);
            t.oncomplete = () => ok(r && 'result' in r ? r.result : undefined);
            t.onerror = t.onabort = () => hiba(t.error);
        });
    }
    const olvas = (s, k) => muvelet([s], 'readonly', t => t.objectStore(s).get(k));
    const ir = (s, k, v) => muvelet([s], 'readwrite', t => t.objectStore(s).put(v, k));
    const torol = (s, k) => muvelet([s], 'readwrite', t => t.objectStore(s).delete(k));

    async function jelszoKulcs(jelszo, so, iter) {
        const alap = await crypto.subtle.importKey('raw', new TextEncoder().encode(jelszo.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
        return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: so, iterations: iter }, alap, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    }
    const importal = nyers => crypto.subtle.importKey('raw', nyers, 'AES-GCM', true, ['encrypt', 'decrypt']);
    async function titkosit(k, bajtok) {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        return { iv: b64(iv), adat: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, bajtok)) };
    }
    const visszafejt = (k, r) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(r.iv) }, k, unb64(r.adat));
    const csomagol = async (k, obj) => titkosit(k, new TextEncoder().encode(JSON.stringify(obj)));
    const kibont = async (k, r) => JSON.parse(new TextDecoder().decode(await visszafejt(k, r)));
    async function ujZar(jelszo, k) {
        const so = crypto.getRandomValues(new Uint8Array(16));
        const kek = await jelszoKulcs(jelszo, so, ITER);
        return { so: b64(so), iter: ITER, kulcs: await titkosit(kek, await crypto.subtle.exportKey('raw', k)) };
    }
    async function zarNyit(z, jelszo) {
        const kek = await jelszoKulcs(jelszo, unb64(z.so), z.iter);
        return importal(await visszafejt(kek, z.kulcs)); // hibás jelszónál kivételt dob
    }
    // az írások sorban futnak le, hogy egy régebbi mentés ne írhasson felül újabbat
    const sorban = fn => { const p = sor.then(fn); sor = p.catch(() => {}); return p; };

    return {
        async indit() { db = await nyit(); zar = await olvas('beallitasok', 'zar') || null; },
        elerheto: () => !!db,
        vanJelszo: () => !!zar,
        nyitva: () => !!kulcs,
        async felold(jelszo) { kulcs = await zarNyit(zar, jelszo); },
        async jelszoBeallit(jelszo) {
            const k = kulcs || await importal(crypto.getRandomValues(new Uint8Array(32)));
            const z = await ujZar(jelszo, k);
            await ir('beallitasok', 'zar', z);
            zar = z; kulcs = k;
            if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
        },
        aktualisMent: obj => {
            const masolat = JSON.parse(JSON.stringify(obj));
            return sorban(async () => {
                if (zar && !kulcs) return;
                await ir('aktualis', 'most', kulcs ? { t: await csomagol(kulcs, masolat) } : { n: masolat });
            });
        },
        async aktualisOlvas() {
            const r = await olvas('aktualis', 'most');
            if (!r) return null;
            return r.t ? kibont(kulcs, r.t) : r.n;
        },
        aktualisTorol: () => sorban(() => torol('aktualis', 'most')),
        alkalomMent: a => { const m = JSON.parse(JSON.stringify(a)); return sorban(async () => ir('alkalmak', m.id, await csomagol(kulcs, m))); },
        async alkalmak() {
            const mind = await muvelet(['alkalmak'], 'readonly', t => t.objectStore('alkalmak').getAll());
            const l = await Promise.all(mind.map(r => kibont(kulcs, r)));
            return l.sort((a, b) => b.datum.localeCompare(a.datum));
        },
        alkalomTorol: id => sorban(() => torol('alkalmak', id)),
        alkalmakTorol: () => sorban(() => muvelet(['alkalmak'], 'readwrite', t => t.objectStore('alkalmak').clear())),
        async mindentTorol() {
            await sorban(() => muvelet(['beallitasok', 'aktualis', 'alkalmak'], 'readwrite', t => { ['beallitasok', 'aktualis', 'alkalmak'].forEach(s => t.objectStore(s).clear()); }));
            zar = null; kulcs = null;
        },
        async masolat() {
            const mind = await muvelet(['alkalmak'], 'readonly', t => t.objectStore('alkalmak').getAll());
            return JSON.stringify({ tipus: 'ingas-masolat', verzio: 1, zar, alkalmak: mind });
        },
        async visszatolt(szoveg, jelszo) {
            const m = JSON.parse(szoveg);
            if (m.tipus !== 'ingas-masolat' || !m.zar || !Array.isArray(m.alkalmak)) throw new Error('forma');
            let k;
            try { k = await zarNyit(m.zar, jelszo); } catch (e) { throw new Error('jelszo'); }
            const l = await Promise.all(m.alkalmak.map(r => kibont(k, r)));
            if (!zar) { await ir('beallitasok', 'zar', m.zar); zar = m.zar; kulcs = k; }
            const megvan = new Map((await this.alkalmak()).map(a => [a.id, a]));
            let uj = 0;
            for (const a of l) {
                const regi = megvan.get(a.id);
                if (regi && (regi.mentve || '') >= (a.mentve || '')) continue;
                await this.alkalomMent(a); uj++;
            }
            return uj;
        }
    };
})();
