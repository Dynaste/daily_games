'use strict';
{
// ---------- Outils ----------
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const alea = n => Math.floor(Math.random() * n);
const melange = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = alea(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const numJour = (k = jour()) => { const [a, m, j] = k.split('-').map(Number); return Math.round(Date.UTC(a, m - 1, j) / 864e5); };
const img = (f, alt = '') => `<img src="img/${f}.webp" alt="${esc(alt)}" width="320" height="320" draggable="false">`;
const maj = s => s[0].toUpperCase() + s.slice(1);
const parImg = Object.fromEntries(BASE.mots.map(m => [m.img, m]));
const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];

// ---------- Mémoire locale (rien ne quitte l'appareil) ----------
const CLE = 'seance.v1';
let stockageOK = true;
let E = { nom: '', courte: false, niveaux: {}, suite: {}, mots: {}, vus: {}, joues: {}, encours: null, sessions: [] };
try { E = { ...E, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { stockageOK = false; }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch { stockageOK = false; } };
garder();
try { navigator.storage?.persist?.().catch(() => {}); } catch {}

// ---------- Choix des éléments : les moins récemment vus d'abord ----------
let pris = new Set(); // images déjà utilisées dans la séance
const niveau = j => E.niveaux[j] || 2;
const choisir = (j, liste, n, id, filtre = () => true) => {
  const vus = E.vus[j] ||= {};
  let l = melange(liste.filter(filtre)).sort((a, b) => (vus[id(a)] || 0) - (vus[id(b)] || 0)).slice(0, n);
  l.forEach(x => vus[id(x)] = numJour());
  return l;
};
const motsPour = (j, n, filtre = () => true) => {
  const libre = m => filtre(m) && !pris.has(m.img);
  const l = choisir(j, BASE.mots, n, m => m.img, libre);
  l.forEach(m => pris.add(m.img));
  return l;
};
// Un mot manqué revient dès le lendemain, puis de plus en plus tard s'il est retrouvé.
const noterMot = (m, ok) => {
  const s = E.mots[m.img] ||= { n: 0, ok: 0, i: 0, du: 0 };
  s.n++; if (ok) s.ok++;
  if (!ok) { s.i = 1; s.du = numJour() + 1; }
  else if (s.i) { s.i = s.i * 3; if (s.i > 30) { s.i = 0; s.du = 0; } else s.du = numJour() + s.i; }
};
const leurres = (m, n, niv) => {
  const proche = x => BASE.confusions.some(c => c.includes(x.img) && c.includes(m.img));
  const meme = melange(BASE.mots.filter(x => x.cat === m.cat && x !== m && !proche(x)));
  const loin = melange(BASE.mots.filter(x => x.cat !== m.cat && !proche(x)));
  const k = niv === 1 ? 0 : niv === 2 ? 1 : n;
  const l = meme.slice(0, k);
  return [...l, ...loin.slice(0, n - l.length)];
};

// ---------- Cadre commun d'un exercice ----------
const insec = s => s.replace(/ ([:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const cadre = (consigne, corps) => {
  const s = E.encours;
  app.innerHTML = `<div class="barre"><div class="pas" role="img" aria-label="Activité ${s.pos + 1} sur ${s.plan.length}">${s.plan.map((_, i) => `<i class="${i <= s.pos ? 'fait' : ''}"></i>`).join('')}</div><button class="lien" id="arret">Pause</button></div>
  <div class="consigne"><h1>${insec(consigne)}</h1></div><div class="scene">${insec(corps)}</div><div class="pied" aria-live="polite"></div>`;
  $('#arret').onclick = () => { accueil(); };
  app.style.setProperty('--c', JEUX[s.plan[s.pos]].c);
  scrollTo(0, 0);
};
const pied = (txt, oui, suite, libelle = 'Suivant') => {
  $('.pied').innerHTML = `<p class="${oui ? 'oui' : ''}">${esc(txt)}</p>${suite ? `<button class="gros" id="suite">${libelle}</button>` : ''}`;
  if (suite) { $('#suite').onclick = suite; $('#suite').focus({ preventScroll: true }); $('#suite').scrollIntoView({ block: 'nearest' }); }
};
const secoue = b => { b.classList.remove('bouge'); void b.offsetWidth; b.classList.add('bouge'); };

// Choix unique : une erreur grise la réponse, on réessaie, puis la bonne est montrée.
const choixUnique = (boutons, bonne, fin, retour) => {
  let err = 0;
  boutons.forEach((b, i) => b.onclick = () => {
    if (i === bonne) {
      boutons.forEach(x => x.disabled = true); b.classList.add('juste');
      pied(fin.txt, true, () => retour({ ok: err === 0, e: err }));
    } else {
      err++; b.disabled = true; b.classList.add('non');
      const reste = boutons.filter(x => !x.disabled).length;
      if (err >= 2 || reste === 1) { boutons.forEach((x, k) => { if (k !== bonne) x.disabled = true; }); boutons[bonne].classList.add('juste'); pied('La bonne réponse est en vert. Touchez-la.'); }
      else pied('Pas tout à fait. Essayez encore.');
    }
  });
};
const nbChoix = n => n + 1; // niveau 1 : 2 choix, 2 : 3, 3 : 4
const boutonsMots = l => `<div class="choix mots">${l.map(t => `<button>${esc(t)}</button>`).join('')}</div>`;
const boutonsImages = l => `<div class="choix images">${l.map((f, i) => `<button aria-label="Image ${i + 1}">${img(f)}</button>`).join('')}</div>`;

// ---------- Les jeux ----------
// prep(niveau) -> liste d'éléments ; jouer(élément, niveau, retour({ok,e,h}))
const JEUX = {
  motimage: {
    nom: 'Le bon mot', dom: 'Mots', c: '#ffcb52', ico: 'red-apple', txt: 'Regardez l\'image et choisissez le mot qui va avec.',
    prep() {
      const du = melange(BASE.mots.filter(m => E.mots[m.img]?.du && E.mots[m.img].du <= numJour() && !pris.has(m.img))).slice(0, 2);
      du.forEach(m => { pris.add(m.img); (E.vus.motimage ||= {})[m.img] = numJour(); });
      return melange([...du, ...motsPour('motimage', 6 - du.length)]).map(m => m.img);
    },
    jouer(id, n, retour) {
      const m = parImg[id], l = melange([m, ...leurres(m, nbChoix(n) - 1, n)]);
      cadre('Qu\'est-ce que c\'est ?', img(id, 'Image à nommer').replace('<img', '<img class="photo"') + boutonsMots(l.map(x => x.nom)));
      choixUnique($$('.choix button'), l.indexOf(m), { txt: `Oui, ${m.nom}.` }, r => { noterMot(m, r.ok); retour(r); });
    },
  },
  imagemot: {
    nom: 'La bonne image', dom: 'Mots', c: '#ffcb52', ico: 'framed-picture', txt: 'Lisez le mot et touchez l\'image qui va avec.',
    prep: () => motsPour('imagemot', 6).map(m => m.img),
    jouer(id, n, retour) {
      const m = parImg[id], l = melange([m, ...leurres(m, n === 1 ? 1 : 3, n)]);
      cadre(`Où est ${m.art === 'des' ? 'l\'image avec ' : ''}${esc(defini(m))} ?`, boutonsImages(l.map(x => x.img)));
      choixUnique($$('.choix button'), l.indexOf(m), { txt: `Oui, ${m.nom}.` }, r => { noterMot(m, r.ok); retour(r); });
    },
  },
  devinette: {
    nom: 'La devinette', dom: 'Mots', c: '#ffcb52', ico: 'light-bulb', txt: 'Lisez l\'indice et touchez l\'image dont on parle.',
    prep: () => motsPour('devinette', 6).map(m => m.img),
    jouer(id, n, retour) {
      const m = parImg[id], l = melange([m, ...leurres(m, n === 1 ? 1 : 3, n)]);
      cadre('Qu\'est-ce que c\'est ?', `<p class="phrase">${esc(m.ind)}</p>${boutonsImages(l.map(x => x.img))}`);
      choixUnique($$('.choix button'), l.indexOf(m), { txt: `Oui, ${m.nom}.` }, r => { noterMot(m, r.ok); retour(r); });
    },
  },
  phrases: {
    nom: 'Finir la phrase', dom: 'Mots', c: '#ffcb52', ico: 'open-book', txt: 'Lisez la phrase et choisissez le mot qui manque.',
    prep: () => choisir('phrases', BASE.phrases, 6, p => p.txt).map(p => p.txt),
    jouer(id, n, retour) {
      const p = BASE.phrases.find(x => x.txt === id), bon = p.choix[0];
      const l = melange(n === 1 ? p.choix.slice(0, 2) : p.choix);
      cadre('Quel mot manque ?', `<p class="phrase">${esc(p.txt).replace('___', '<b>&nbsp;?&nbsp;</b>')}</p>${boutonsMots(l)}`);
      const bt = $$('.choix button');
      choixUnique(bt, l.indexOf(bon), { txt: 'Oui, c\'est ça.' }, retour);
      bt[l.indexOf(bon)].addEventListener('click', () => { $('.phrase b').textContent = bon; });
    },
  },
  lettres: {
    nom: 'Écrire le mot', dom: 'Mots', c: '#ffcb52', ico: 'pencil', txt: 'Touchez les lettres dans l\'ordre pour écrire le mot.',
    prep(n) { const [a, b] = [[3, 5], [4, 6], [6, 8]][n - 1]; return motsPour('lettres', 4, m => /^[^\s'œ-]+$/.test(m.mot) && m.mot.length >= a && m.mot.length <= b).map(m => m.img); },
    jouer(id, n, retour) {
      const m = parImg[id], mot = m.mot.toUpperCase(), L = [...mot]; let pos = 0, err = 0, ici = 0;
      let t = melange(L); while (t.join('') === mot && new Set(L).size > 1) t = melange(L);
      cadre(n === 1 ? `Recopiez : ${esc(mot)}` : 'Écrivez le mot', `${img(id, m.mot).replace('<img', '<img class="photo" style="width:min(24vh,220px)"')}<div class="lettres" id="cases">${L.map(() => '<span></span>').join('')}</div><div class="lettres" id="tuiles">${t.map(x => `<button>${x}</button>`).join('')}</div>`);
      const cases = $$('#cases span'), tu = $$('#tuiles button');
      const poser = b => {
        cases[pos].textContent = b.textContent; b.disabled = true; pos++; ici = 0; tu.forEach(x => x.classList.remove('aide'));
        if (pos === L.length) { noterMot(m, err === 0); pied(`Oui, ${m.nom}.`, true, () => retour({ ok: err === 0, e: err })); }
      };
      tu.forEach(b => b.onclick = () => {
        if (b.textContent === L[pos]) return poser(b);
        err++; ici++; secoue(b);
        if (ici >= 2) tu.find(x => !x.disabled && x.textContent === L[pos]).classList.add('aide');
      });
      if (n === 2) poser(tu.find(b => b.textContent === L[0]));
    },
  },
  verbes: {
    nom: 'Que fait-on ?', dom: 'Mots', c: '#ffcb52', ico: 'person-swimming', txt: 'Regardez l\'image et choisissez l\'action.',
    prep: () => choisir('verbes', BASE.actions, 6, a => a.img).map(a => a.img),
    jouer(id, n, retour) {
      const a = BASE.actions.find(x => x.img === id), l = melange([a, ...melange(BASE.actions.filter(x => x !== a)).slice(0, nbChoix(n) - 1)]);
      cadre('Quelle est l\'action ?', img(id, 'Une action').replace('<img', '<img class="photo"') + boutonsMots(l.map(x => x.mot)));
      choixUnique($$('.choix button'), l.indexOf(a), { txt: a.fin }, retour);
    },
  },
  intrus: {
    nom: 'L\'intrus', dom: 'Sens', c: '#6fd0c8', ico: 'puzzle-piece', txt: 'Trois images vont ensemble. Trouvez celle qui n\'a rien à voir.',
    prep(n) {
      const F = BASE.familles, l = [];
      const ordre = choisir('intrus', F, 5, f => f.nom, f => n < 3 || BASE.proches.some(p => p.includes(F.indexOf(f))));
      for (const f of ordre) {
        const i = F.indexOf(f);
        const proche = BASE.proches.flat().includes(i);
        const autres = n === 3 && proche ? BASE.proches.filter(p => p.includes(i)).map(p => p[0] === i ? p[1] : p[0])
          : F.map((_, k) => k).filter(k => k !== i && !(proche && BASE.proches.flat().includes(k) && (k > 1) === (i > 1)) && !(i === 14 && k === 8) && !(i === 8 && k === 14));
        const g = F[autres[alea(autres.length)]];
        l.push({ f: f.nom, trois: melange(f.imgs).slice(0, 3), un: g.imgs[alea(g.imgs.length)] });
      }
      return l;
    },
    jouer(x, n, retour) {
      const l = melange([x.un, ...x.trois]), m = parImg[x.un];
      cadre('Quelle image ne va pas avec les autres ?', boutonsImages(l));
      choixUnique($$('.choix button'), l.indexOf(x.un), { txt: `Oui, ${m.nom}. Les autres sont ${x.f}.` }, retour);
    },
  },
  paires: {
    nom: 'Ce qui va ensemble', dom: 'Sens', c: '#6fd0c8', ico: 'key', txt: 'Une image est en haut. Trouvez celle qui va avec.',
    prep: () => choisir('paires', BASE.paires, 5, p => p.a + p.b).map(p => p.a + '|' + p.b),
    jouer(id, n, retour) {
      const p = BASE.paires.find(x => x.a + '|' + x.b === id);
      const cat = f => parImg[f]?.cat || f;
      const autres = melange(BASE.paires.filter(x => x !== p && !BASE.eviter[p.a]?.includes(x.b) && ![x.a, x.b].includes(p.a) && ![x.a, x.b].includes(p.b) && cat(x.b) !== cat(p.a) && cat(x.b) !== cat(p.b))).slice(0, nbChoix(n) - 1);
      const l = melange([p.b, ...autres.map(x => x.b)]);
      cadre('Qu\'est-ce qui va avec ?', `<img class="photo" style="width:min(22vh,190px)" src="img/${p.a}.webp" alt=""><div class="choix images" style="grid-template-columns:repeat(${l.length},minmax(0,min(170px,24vh)))">${l.map((f, i) => `<button aria-label="Image ${i + 1}">${img(f)}</button>`).join('')}</div>`);
      choixUnique($$('.choix button'), l.indexOf(p.b), { txt: p.fin }, retour);
    },
  },
  ordre: {
    nom: 'Dans l\'ordre', dom: 'Sens', c: '#6fd0c8', ico: 'spiral-calendar', txt: 'Touchez les étapes dans l\'ordre, de la première à la dernière.',
    prep: () => choisir('ordre', BASE.ordres, 3, o => o.titre).map(o => o.titre),
    jouer(id, n, retour) {
      const o = BASE.ordres.find(x => x.titre === id), et = o.etapes.slice(0, n === 1 ? 3 : 4);
      let l = melange(et); while (l.every((x, i) => x === et[i])) l = melange(et);
      let pos = 0, err = 0, ici = 0;
      cadre(esc(o.titre), `<p>Touchez la première étape, puis la suivante.</p><div class="ordre">${l.map(x => `<button><i></i><span>${esc(x)}</span></button>`).join('')}</div>`);
      const bt = $$('.ordre button');
      bt.forEach((b, i) => b.onclick = () => {
        if (l[i] === et[pos]) {
          pos++; ici = 0; bt.forEach(x => x.classList.remove('aide')); b.classList.add('juste'); b.disabled = true; b.querySelector('i').textContent = pos;
          if (pos === et.length) { pied('Oui, c\'est le bon ordre.', true, () => retour({ ok: err === 0, e: err })); }
        } else { err++; ici++; secoue(b); if (ici >= 2) bt[l.indexOf(et[pos])].classList.add('aide'); }
      });
    },
  },
  memory: {
    nom: 'Memory', dom: 'Mémoire', c: '#c0a8f5', ico: 'teddy-bear', txt: 'Retournez les cartes deux par deux pour retrouver les images identiques.',
    prep(n) { const k = [3, 4, 6][n - 1]; return (n === 3 ? [0] : [0, 1]).map(() => motsPour('memory', k).map(m => m.img)); },
    jouer(ids, n, retour) {
      const l = melange([...ids, ...ids]); let ouv = [], trouve = 0, coups = 0;
      cadre('Trouvez les images identiques', `<div class="grille" style="--n:${l.length === 6 ? 3 : 4};--r:${l.length === 12 ? 3 : 2}">${l.map((f, i) => `<button class="carte dos" aria-label="Carte ${i + 1}">${img(f)}</button>`).join('')}</div>`);
      const bt = $$('.carte');
      bt.forEach((b, i) => b.onclick = () => {
        if (!b.classList.contains('dos')) return;
        // Deux cartes différentes restent visibles jusqu'au toucher suivant : aucun délai imposé.
        if (ouv.length === 2) { ouv.forEach(k => { bt[k].classList.add('dos'); bt[k].setAttribute('aria-label', `Carte ${k + 1}`); }); ouv = []; }
        b.classList.remove('dos'); b.setAttribute('aria-label', parImg[l[i]].mot); ouv.push(i);
        if (ouv.length < 2) { $('.pied').innerHTML = ''; return; }
        coups++;
        if (l[ouv[0]] === l[ouv[1]]) {
          ouv.forEach(k => { bt[k].classList.add('juste'); }); ouv = []; trouve++;
          if (trouve === ids.length) pied('Toutes les paires sont trouvées.', true, () => retour({ ok: coups <= ids.length * 2, e: coups - ids.length }));
          else pied(maj(parImg[l[i]].nom), true);
        } else pied('Touchez une autre carte pour continuer.');
      });
    },
  },
  courses: {
    nom: 'La liste de courses', dom: 'Mémoire', c: '#c0a8f5', ico: 'basket', txt: 'Retenez la liste, puis retrouvez ce qu\'il fallait acheter.',
    prep(n) { const k = n + 1; return [0, 1].map(() => { const l = motsPour('courses', k * 2, m => ['fruit', 'légume', 'aliment', 'boisson'].includes(m.cat)).map(m => m.img); return { liste: l.slice(0, k), autres: l.slice(k) }; }); },
    jouer(x, n, retour) {
      let h = 0, err = 0; const ok = new Set(), non = new Set(), ordre = melange([...x.liste, ...x.autres]);
      const montrer = () => {
        cadre('Retenez cette liste', `<div class="liste">${x.liste.map(f => `<div>${img(f)}${esc(parImg[f].nom)}</div>`).join('')}</div>`);
        pied('Prenez votre temps.', false, chercher, 'C\'est retenu');
      };
      const chercher = () => {
        cadre('Que fallait-il acheter ?', `<div class="grille" style="--n:${ordre.length === 6 ? 3 : ordre.length === 4 ? 2 : 4};--r:2">${ordre.map(f => `<button class="tuile ${ok.has(f) ? 'juste' : non.has(f) ? 'non' : ''}" aria-label="${esc(parImg[f].nom)}">${img(f)}</button>`).join('')}</div>`);
        $('.pied').innerHTML = `<p>${x.liste.length} choses à trouver</p><button class="clair" id="revoir">Revoir la liste</button>`;
        $('#revoir').onclick = () => { h++; montrer(); };
        $$('.tuile').forEach((b, i) => b.onclick = () => {
          const f = ordre[i]; if (ok.has(f) || non.has(f)) return;
          if (!x.liste.includes(f)) { err++; non.add(f); b.classList.add('non'); return; }
          ok.add(f); b.classList.add('juste');
          if (ok.size === x.liste.length) { $$('.tuile').forEach(t => t.disabled = true); pied('Oui, tout y est.', true, () => retour({ ok: !err && !h, e: err, h })); }
        });
      };
      montrer();
    },
  },
  chercher: {
    nom: 'Cherchez bien', dom: 'Attention', c: '#8dc2ff', ico: 'glasses', txt: 'Trouvez toutes les images demandées dans la grille.',
    prep: () => motsPour('chercher', 3, m => !['du', 'de l\'', 'des'].includes(m.art)).map(m => m.img),
    jouer(id, n, retour) {
      const m = parImg[id], T = [9, 12, 16][n - 1], k = 2 + n;
      const l = melange([...Array(k).fill(id), ...leurres(m, T - k, n === 1 ? 1 : 2)].map(x => x.img || x));
      let t = 0, err = 0;
      cadre(`Touchez ${k} fois : ${esc(m.mot)}`, `<div class="grille" style="--n:${T === 9 ? 3 : 4};--r:${T === 16 ? 4 : 3}">${l.map(f => `<button class="tuile" aria-label="${esc(parImg[f].mot)}">${img(f)}</button>`).join('')}</div>`);
      $$('.tuile').forEach((b, i) => b.onclick = () => {
        if (b.classList.contains('juste')) return;
        if (l[i] !== id) { err++; secoue(b); return; }
        b.classList.add('juste'); t++;
        pied(`${t} sur ${k}`, true, t === k ? () => retour({ ok: err === 0, e: err }) : null);
      });
    },
  },
  compter: {
    nom: 'Combien ?', dom: 'Attention', c: '#8dc2ff', ico: 'game-die', txt: 'Comptez les images et choisissez le bon nombre.',
    prep(n) { return motsPour('compter', 5, m => ['fruit', 'animal', 'fleur', 'légume'].includes(m.cat) && ['un', 'une'].includes(m.art)).map(m => { const [a, b] = [[2, 5], [4, 9], [4, 9]][n - 1]; return { f: m.img, k: a + alea(b - a + 1), g: n === 3 ? leurres(m, 1, 1)[0].img : null }; }); },
    jouer(x, n, retour) {
      const m = parImg[x.f], tout = melange([...Array(x.k).fill(x.f), ...(x.g ? Array(3 + alea(3)).fill(x.g) : [])]);
      const bas = Math.max(1, x.k - alea(3)), l = [bas, bas + 1, bas + 2];
      cadre(x.g ? `Comptez seulement : ${esc(m.mot)}` : 'Combien y en a-t-il ?', `<div class="compte">${tout.map(f => img(f)).join('')}</div>${boutonsMots(l)}`);
      $$('.choix button').forEach(b => b.style.flex = '0 1 120px');
      choixUnique($$('.choix button'), l.indexOf(x.k), { txt: `Oui, il y en a ${x.k}.` }, retour);
    },
  },
  heure: {
    nom: 'Quelle heure est-il ?', dom: 'Attention', c: '#8dc2ff', ico: 'alarm-clock', txt: 'Regardez l\'horloge et choisissez l\'heure.',
    prep(n) { const m = [[0], [0, 30], [0, 15, 30, 45]][n - 1]; return melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 5).map((h, i) => [h, m[i % m.length]]); },
    jouer([h, mn], n, retour) {
      const dit = (h, m) => { const H = m === 45 ? h % 12 + 1 : h; return `${H} heure${H > 1 ? 's' : ''}${{ 0: '', 15: ' et quart', 30: ' et demie', 45: ' moins le quart' }[m]}`; };
      const autre = new Set([dit(h, mn)]), ms = [[0], [0, 30], [0, 15, 30, 45]][n - 1];
      if (mn) autre.add(dit(h, ms.find(x => x !== mn)));
      while (autre.size < nbChoix(n)) autre.add(dit((h + [1, 2, 3, 6, 9, 10, 11][alea(7)] - 1) % 12 + 1, ms[alea(ms.length)]));
      const l = melange([...autre]), P = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)];
      const [hx, hy] = P(h * 30 + mn / 2, 42), [mx, my] = P(mn * 6, 64);
      const cadran = Array.from({ length: 12 }, (_, i) => { const [x, y] = P((i + 1) * 30, 78); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${i + 1}</text>`; }).join('');
      cadre('Quelle heure est-il ?', `<svg class="horloge" viewBox="0 0 200 200" role="img" aria-label="Horloge" font-size="19" font-weight="700" fill="#2b1a40"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#2b1a40" stroke-width="7"/>${cadran}<g stroke-linecap="round" stroke-width="8"><path d="M100 100L${hx} ${hy}" stroke="#d5432b" stroke-width="10"/><path d="M100 100L${mx} ${my}" stroke="#2b1a40" stroke-width="6"/></g><circle cx="100" cy="100" r="7"/></svg>${boutonsMots(l)}`);
      choixUnique($$('.choix button'), l.indexOf(dit(h, mn)), { txt: `Oui, il est ${dit(h, mn)}.` }, retour);
    },
  },
};
const voyelle = m => /^[aeiouyàâéèêëîïôûœ]/i.test(m) || ['hélicoptère', 'hôpital'].includes(m);
const defini = m => m.art === 'des' ? 'les ' + m.mot : voyelle(m.mot) ? 'l\'' + m.mot : (['le', 'la'].includes(m.art) ? m.art : m.art === 'une' ? 'la' : 'le') + ' ' + m.mot;

// ---------- Séance ----------
const DOMAINES = { Mots: [], Sens: [], 'Mémoire': [], Attention: [] };
for (const k in JEUX) DOMAINES[JEUX[k].dom]?.push(k);
const ancien = l => melange(l).sort((a, b) => (E.joues[a] || 0) - (E.joues[b] || 0))[0];
const nouveauPlan = () => {
  let d = Object.keys(DOMAINES).map(k => ancien(DOMAINES[k]));
  if (E.courte) d = melange(d).sort((a, b) => dernier(JEUX[a].dom) - dernier(JEUX[b].dom)).slice(0, 2);
  return ['motimage', ...d];
};
const dernier = dom => Math.max(0, ...DOMAINES[dom].map(k => E.joues[k] || 0));
const commencer = () => {
  if (!E.encours || E.encours.d !== jour()) E.encours = { d: jour(), t: Date.now(), plan: nouveauPlan(), pos: 0, act: [], pris: [] };
  pris = new Set(E.encours.pris); garder(); presenter();
};
const presenter = () => {
  const s = E.encours, j = s.plan[s.pos], J = JEUX[j];
  app.style.setProperty('--c', J.c);
  app.innerHTML = `<div class="intro">${img(J.ico)}<h1>${J.nom}</h1><p>${J.txt}</p><button class="gros">C'est parti</button></div>`;
  $('.gros').onclick = () => { lancer(j); };
};
const lancer = j => {
  const n = niveau(j), items = JEUX[j].prep(n), it = [], t0 = Date.now(); let i = 0;
  garder();
  const suite = () => {
    if (i === items.length) return finActivite(j, n, it, Math.round((Date.now() - t0) / 1000));
    const x = items[i];
    JEUX[j].jouer(x, n, r => { it.push([nomItem(j, x), r.ok ? 1 : 0, r.e || 0, r.h || 0]); i++; suite(); });
  };
  suite();
};
const nomItem = (j, x) => {
  if (Array.isArray(x)) return j === 'heure' ? x.join('h').replace(/h0$/, 'h') : x.length + ' paires';
  if (typeof x === 'object') return x.f && x.k ? `${x.k} ${parImg[x.f].mot}` : x.un ? `${parImg[x.un].mot} parmi ${x.f}` : x.liste.map(f => parImg[f].mot).join(' + ');
  return parImg[x]?.mot || (j === 'verbes' ? BASE.actions.find(a => a.img === x).mot : x.replace(/\|.*/, m => j === 'paires' ? ' + ' + m.slice(1) : m));
};
const finActivite = (j, n, it, s) => {
  const S = E.encours, ok = it.filter(x => x[1]).length, r = ok / it.length;
  S.act.push({ j, n, s, it }); S.pos++; S.pris = [...pris];
  E.joues[j] = numJour() + S.act.length / 10;
  // Le niveau monte après deux réussites de suite, et descend après deux séances difficiles.
  {
    const p = E.suite[j] || 0, q = r >= .8 ? Math.max(0, p) + 1 : r < .5 ? Math.min(0, p) - 1 : 0;
    E.suite[j] = q;
    if (Math.abs(q) === 2) { E.niveaux[j] = Math.min(3, Math.max(1, n + Math.sign(q))); E.suite[j] = 0; }
  }
  if (S.pos < S.plan.length) { garder(); return presenter(); }
  E.sessions.push({ d: S.d, s: S.act.reduce((a, x) => a + x.s, 0), act: S.act });
  E.encours = null; garder(); bravo();
};

// ---------- Installation sur l'écran d'accueil ----------
const installee = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const pomme = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
let invite = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
const installer = () => {
  const etapes = pomme
    ? ['Ouvrez cette page dans Safari.', 'Touchez le bouton Partager (un carré avec une flèche vers le haut). S\'il n\'est pas visible, touchez d\'abord les trois points.', 'Choisissez « Sur l\'écran d\'accueil », puis « Ajouter ». Si « Ouvrir comme app web » est proposé, laissez-le activé.', 'Ouvrez l\'app depuis l\'écran d\'accueil et entrez le prénom là-bas.']
    : ['Ouvrez le menu du navigateur.', 'Choisissez « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ». Dans Safari sur Mac : Fichier, puis « Ajouter au Dock ».', 'Ouvrez l\'app depuis sa nouvelle icône et entrez le prénom là-bas.'];
  app.innerHTML = `<div class="famille"><div><button class="clair" id="ret">Retour</button></div><h1>Installer comme une app</h1><ol>${etapes.map(e => `<li>${e}</li>`).join('')}</ol>${invite ? '<div><button class="gros" id="inst">Installer</button></div>' : ''}<p class="gris">À faire avant la première séance : sur iPhone et iPad, l'app ne retrouve pas ce qui a été enregistré dans Safari. Une fois installée, elle garde mieux les résultats.</p></div>`;
  $('#ret').onclick = accueil;
  if (invite) $('#inst').onclick = () => { invite.prompt(); invite = null; };
};

// ---------- Accueil ----------
const decor = `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="ciel" x2="0" y2="1"><stop stop-color="#ffc58f"/><stop offset=".7" stop-color="#ffe9b8"/></linearGradient><linearGradient id="h1" x2="0" y2="1"><stop stop-color="#f3a58f"/><stop offset="1" stop-color="#e58a86"/></linearGradient><linearGradient id="h2" x2="0" y2="1"><stop stop-color="#5fb39a"/><stop offset="1" stop-color="#3f9384"/></linearGradient><linearGradient id="h3" x2="0" y2="1"><stop stop-color="#2f7a72"/><stop offset="1" stop-color="#1d4f55"/></linearGradient></defs>
<path fill="url(#ciel)" d="M0 0h1200v800H0z"/><circle cx="600" cy="560" r="230" fill="#ffdf8a" opacity=".55"/><circle cx="600" cy="560" r="150" fill="#ffb84a"/>
<path fill="url(#h1)" d="M0 610C140 520 270 540 400 585S690 640 830 570s260-60 370 0v230H0z"/>
<path fill="url(#h2)" d="M0 690C160 600 330 610 520 660s420 40 680-60v200H0z"/>
<g transform="translate(800 578)"><ellipse cx="62" cy="83" rx="92" ry="9" fill="#2f7a72" opacity=".5"/><path fill="#fff4e2" d="M10 30h84v52H10z"/><path fill="#ead3c4" d="M94 30h34v52H94z"/><path fill="#d5432b" d="M0 34 52-8 104 34z"/><path fill="#a93222" d="M52-8h44l42 42h-34z"/><path fill="#2b1a40" d="M44 52h18v30H44z"/><path fill="#ffc94d" d="M20 44h14v14H20zM72 44h14v14H72z"/><path fill="#a93222" d="M84-22h14v26H84z"/></g>
<g><path fill="#1d4f55" d="M726 596h10v64h-10zM972 560h12v84h-12zM232 590h12v76h-12z"/><ellipse cx="731" cy="580" rx="30" ry="44" fill="#2f7a72"/><path fill="#3f9384" d="M731 536a30 44 0 0 0-24 70c-2-30 8-52 24-70z"/><ellipse cx="978" cy="534" rx="42" ry="58" fill="#2f7a72"/><path fill="#4aa590" d="M978 476a42 58 0 0 0-34 92c-3-38 10-70 34-92z"/><ellipse cx="238" cy="566" rx="38" ry="54" fill="#2f7a72"/><path fill="#4aa590" d="M238 512a38 54 0 0 0-31 85c-3-36 9-64 31-85z"/></g>
<path fill="url(#h3)" d="M0 745c190-70 390-60 600-20s420 20 600-25v100H0z"/>
<g fill="none" stroke="#2b1a40" stroke-width="4" stroke-linecap="round"><path d="M250 330q14-14 26 0q12-14 26 0M320 370q10-10 19 0q9-10 19 0M900 300q12-12 22 0q10-12 22 0"/></g></svg>`;
const ecran = html => { app.innerHTML = `<div class="accueil">${decor}${html}</div>`; scrollTo(0, 0); };
const dateLongue = () => maj(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
const accueil = () => {
  if (!E.nom) return premiere();
  const fait = E.sessions.some(s => s.d === jour()), reprise = E.encours?.d === jour();
  ecran(`<h1>Bonjour ${esc(E.nom)}</h1><p>${dateLongue()}</p>${fait && !reprise
    ? '<p><b>La séance du jour est faite.</b></p><button class="clair" id="go">Jouer encore un peu</button>'
    : `<button class="gros" id="go">${reprise ? 'Continuer' : 'Commencer'}</button>`}<button class="lien" id="fam">Espace famille</button>`);
  $('#go').onclick = commencer; $('#fam').onclick = famille;
};
const premiere = () => {
  ecran(`<h1>Bonjour</h1><form><label for="nom">Quel est votre prénom ?</label><input id="nom" autocomplete="given-name" maxlength="30" required><button class="gros">Continuer</button></form>${installee ? '' : '<button class="lien" id="ins">Installer comme une app</button>'}`);
  if (!installee) $('#ins').onclick = installer;
  $('form').onsubmit = e => { e.preventDefault(); const v = $('#nom').value.trim(); if (v) { E.nom = maj(v); garder(); accueil(); } };
};
const bravo = () => {
  ecran(`<h1>Bravo ${esc(E.nom)}</h1><p>C'est fini pour aujourd'hui. À demain.</p><button class="gros" id="ret">Terminer</button>`);
  $('#ret').onclick = accueil;
};

// ---------- Espace famille ----------
const bilan = (de, a) => {
  const o = {};
  for (const s of E.sessions) { const d = numJour(s.d); if (d <= de || d > a) continue; for (const x of s.act) { const D = o[JEUX[x.j].dom] ||= [0, 0]; for (const i of x.it) { D[0] += i[1]; D[1]++; } } }
  return o;
};
const aRevoir = () => BASE.mots.filter(m => E.mots[m.img] && E.mots[m.img].ok < E.mots[m.img].n).sort((a, b) => { const r = m => E.mots[m.img].ok / E.mots[m.img].n; return r(a) - r(b) || E.mots[b.img].n - E.mots[a.img].n; }).slice(0, 20);
const pct = d => d ? Math.round(100 * d[0] / d[1]) + ' %' : '–';
const dateCourte = k => k.split('-').reverse().join('/');
const minutes = s => Math.max(1, Math.round(s / 60)) + ' min';
const csv = () => {
  const c = v => `"${String(v).replace(/"/g, '""').replace(/^([=+@-])/, "'$1")}"`;
  return '\ufeff' + [['Date', 'Domaine', 'Jeu', 'Niveau', 'Élément', 'Réussi du premier coup', 'Erreurs', 'Indices'], ...E.sessions.flatMap(s => s.act.flatMap(x => x.it.map(i => [s.d, JEUX[x.j].dom, JEUX[x.j].nom, x.n, i[0], i[1] ? 'oui' : 'non', i[2], i[3]])))].map(l => l.map(c).join(';')).join('\r\n');
};
const enregistrer = async (nom, txt) => {
  if (window.claude?.use) { const d = await window.claude.use('downloads'); if (d) return d.save({ filename: nom, data: new Blob([txt], { type: 'text/csv' }) }); }
  const f = new File([txt], nom, { type: 'text/csv' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
const famille = () => {
  const J = numJour(), b1 = bilan(J - 30, J), b0 = bilan(J - 60, J - 30), S = E.sessions, r = S.filter(s => numJour(s.d) > J - 30), mots = aRevoir();
  const doms = Object.keys(DOMAINES), jours = new Set(r.map(s => s.d)).size;
  const texte = () => [`Résultats au ${dateCourte(jour())}`, `Jours d'entraînement sur 30 : ${jours}`, ...doms.map(d => `${d} : ${pct(b1[d])} (30 jours d'avant : ${pct(b0[d])})`), `Mots à revoir : ${mots.map(m => m.mot).join(', ') || 'aucun'}`].join('\n');
  app.innerHTML = `<div class="famille"><div><button class="clair" id="ret">Retour</button></div><h1>Espace famille</h1>
  ${stockageOK ? '' : '<p><b>Ce navigateur refuse d\'enregistrer. Les résultats seront perdus en fermant la page.</b></p>'}
  <section><h2>Les 30 derniers jours</h2><p>${S.length ? `${jours} jour${jours > 1 ? 's' : ''} d'entraînement, ${r.length} séance${r.length > 1 ? 's' : ''}.` : 'Aucune séance terminée pour le moment.'}</p>
  <table><thead><tr><th>Réussi du premier coup</th><th class="n">30 derniers jours</th><th class="n">30 jours d'avant</th></tr></thead><tbody>${doms.map(d => `<tr><td>${d}</td><td class="n"><b>${pct(b1[d])}</b></td><td class="n">${pct(b0[d])}</td></tr>`).join('')}</tbody></table>
  <p class="gris">Les jeux deviennent plus durs ou plus faciles selon les réussites : un pourcentage stable peut cacher un changement de niveau.</p></section>
  <section><h2>Mots à revoir</h2><p>${mots.length ? mots.map(m => `${esc(m.mot)} (${E.mots[m.img].ok}/${E.mots[m.img].n})`).join(', ') : 'Aucun pour le moment.'}</p></section>
  <section><h2>Récupérer les résultats</h2><div class="rang" style="justify-content:start"><button class="clair" id="csv">Télécharger pour Excel</button><button class="clair" id="cop">Copier le résumé</button></div><p id="etat" role="status"></p></section>
  ${S.length ? `<section><h2>Séances</h2><table><thead><tr><th>Date</th><th>Jeux</th><th class="n">Réussite</th><th class="n">Durée</th></tr></thead><tbody>${S.slice(-60).reverse().map(s => { const i = s.act.flatMap(x => x.it); return `<tr><td>${dateCourte(s.d)}</td><td>${s.act.map(x => JEUX[x.j].nom).join(', ')}</td><td class="n">${pct([i.filter(x => x[1]).length, i.length])}</td><td class="n">${minutes(s.s)}</td></tr>`; }).join('')}</tbody></table></section>` : ''}
  <section><h2>Réglages</h2><label for="nom">Prénom <input type="text" id="nom" maxlength="30" value="${esc(E.nom)}"></label><label><input type="checkbox" id="ct" ${E.courte ? 'checked' : ''}> Séance courte (3 jeux au lieu de 5)</label>
  ${installee ? '' : '<p><button class="lien" id="ins" style="padding-left:0">Installer comme une app</button></p>'}<p><button class="lien" id="eff" style="padding-left:0">Tout effacer</button></p></section></div>`;
  scrollTo(0, 0);
  const etat = t => $('#etat').textContent = t;
  $('#ret').onclick = accueil;
  $('#csv').onclick = () => enregistrer(`resultats-${jour()}.csv`, csv()).then(() => etat('Fichier prêt.'), () => etat('Le fichier n\'a pas été enregistré.'));
  $('#cop').onclick = () => { const p = navigator.clipboard?.writeText(texte()); (p || Promise.reject()).then(() => etat('Résumé copié.'), () => etat('La copie est bloquée par ce navigateur.')); };
  $('#nom').onchange = e => { const v = e.target.value.trim(); if (v) { E.nom = maj(v); garder(); } };
  if (!installee) $('#ins').onclick = installer;
  $('#ct').onchange = e => { E.courte = e.target.checked; garder(); };
  $('#eff').onclick = e => { const b = e.target; if (b.dataset.sur) { try { localStorage.removeItem(CLE); } catch {} location.reload(); } else { b.dataset.sur = 1; b.textContent = 'Toucher encore pour effacer le prénom et tous les résultats'; } };
};
accueil();
}
