/* CappyFairPick – wagi, losowanie, lekcje, raport. Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const F = g.FP = {}, kl = (x, a, b) => Math.min(b, Math.max(a, x));
  F.WYNIKI = ['good', 'partial', 'retry', 'pass', 'skip'];
  /* „pas” i „pomiń” nie są odpowiedzią, więc nie zabierają kolejki */
  const tura = e => e.result !== 'pass' && e.result !== 'skip';
  /* ev – zdarzenia jednej klasy od najstarszego. Waga rośnie z liczbą losowań od ostatniej odpowiedzi,
     a mnożnik wyrównuje, gdy ktoś odpowiadał rzadziej albo częściej niż reszta. */
  F.wagi = (ids, ev, o = {}) => {
    const alfa = o.alfa == null ? .5 : o.alfa, n = ids.length || 1, T = ev.filter(tura), okno = T.slice(-6 * n), w = {}, ost = {}, ile = {}, lek = new Set(), kon = {};
    T.forEach((e, i) => { ost[e.student] = i; }); okno.forEach(e => { ile[e.student] = (ile[e.student] || 0) + 1; }); ev.forEach(e => { kon[e.student] = e.result; if (o.les && e.les === o.les && e.result !== 'pass') lek.add(e.student); });
    const sr = ids.reduce((a, i) => a + (ile[i] || 0), 0) / n;
    ids.forEach(i => { const od = Math.min(3 * n, ost[i] == null ? T.length : T.length - 1 - ost[i]); let x = 1 + od * alfa; if (alfa > 0) x *= Math.pow(2, kl(sr - (ile[i] || 0), -2, 2)); if (lek.has(i)) x *= .1; if (kon[i] === 'pass') x *= 1.5; w[i] = x; }); return w;
  };
  F.losuj = (ids, w, ile = 1, r = Math.random) => { const p = ids.slice(), wyn = []; while (p.length && wyn.length < ile) { const S = p.reduce((a, i) => a + w[i], 0); let x = r() * S, k = 0; while (k < p.length - 1 && (x -= w[p[k]]) >= 0) k++; wyn.push(p.splice(k, 1)[0]); } return wyn; };
  /* cicha lista: kolejne losowania policzone z góry */
  F.kolejka = (ids, ev, o, ile, r = Math.random) => { const e = ev.slice(), wyn = []; while (wyn.length < ile && ids.length) { const x = F.losuj(ids, F.wagi(ids, e, o), 1, r)[0]; wyn.push(x); e.push({ student: x, result: '', les: o.les }); } return wyn; };
  /* ta sama lekcja: ten sam przedmiot i nie więcej niż 50 minut od ostatniego losowania */
  F.lekcja = (ev, przedmiot, teraz) => { const e = ev[ev.length - 1]; return e && e.les && e.subject === przedmiot && teraz - Date.parse(e.t) < 50 * 6e4 && teraz >= Date.parse(e.t) - 6e4 ? e.les : ''; };
  F.pon = d => { d = new Date(d); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; };
  F.pasy = (ev, id, teraz) => { const p = +F.pon(teraz); return ev.filter(e => e.student === id && e.result === 'pass' && Date.parse(e.t) >= p).length; };
  F.lok = d => { const z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds()); };
  F.raport = (ids, ev, od, doo) => { const w = {}; ids.forEach(i => { w[i] = { n: 0, good: 0, partial: 0, retry: 0, pass: 0, skip: 0, brak: 0, ost: '' }; }); ev.forEach(e => { const q = w[e.student], d = e.t.slice(0, 10); if (!q || (od && d < od) || (doo && d > doo)) return; if (tura(e)) { q.n++; q.ost = d > q.ost ? d : q.ost; } q[e.result || 'brak']++; }); return w; };
  /* koło: pola równej szerokości. kat() daje obrót, przy którym wskazówka (kąt fi) stoi na polu nr i */
  const DW = Math.PI * 2; F.kat = (n, i, fi = 0, odch = 0) => fi - (i + .5 + kl(odch, -.38, .38)) * DW / n;
  F.pole = (n, rot, fi = 0) => Math.floor((((fi - rot) % DW) + DW) % DW / (DW / n)) % n;
  F.hamuj = p => 1 - Math.pow(1 - kl(p, 0, 1), 3.4);
  if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
