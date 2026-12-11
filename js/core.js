/* État, calculs et outils partagés. Les données restent dans ce navigateur. */
const CLE = 'envie-du-matin-v1';
const V = {}; // écrans
const A = {}; // actions (data-a="nom")

const etatVide = () => ({
  profil: null, decalage: 0, suivi: {}, sansDepuis: null, rituels: [], delai: 15, reveil: '', reveilSonne: '',
  defi: {}, journal: [], enviesPassees: 0, rechutes: [], tirelire: { nom: 'Une sortie en famille', montant: 60 },
  premium: null, proche: { nom: '', tel: '', accord: false }, perf: { avant: null, apres: null },
  applaudi: [], messages: [], engagementVu: null, defiSuivant: null, ville: '', demo: false,
});

let S = etatVide();
try { S = { ...S, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) { /* stockage illisible : on repart de zéro */ }
const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { toast('Impossible d’enregistrer sur cet appareil.'); } };

/* ---------- Dates ---------- */
const maintenant = () => new Date(Date.now() + S.decalage * 864e5);
const cle = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ilYa = (n) => { const d = maintenant(); d.setDate(d.getDate() - n); return d; };
const aujourdhui = () => cle(maintenant());
const joursEntre = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);

/* ---------- Calculs ---------- */
const estVape = () => S.profil.produit === 'vape';
const unite = () => (estVape() ? 'bouffées' : 'cigarettes');
const parJour = () => Math.max(1, Number(S.profil.quantite) || 1);
const coutJour = () => (Number(S.profil.depense) || 0) / 7;
const ton = () => TON[S.profil.parcours];

function bilan() {
  let sans = 0, evite = 0, argent = 0;
  for (const n of Object.values(S.suivi)) {
    if (n === 0) sans++;
    const part = Math.max(0, parJour() - n);
    evite += part;
    argent += (part / parJour()) * coutJour();
  }
  let serie = 0;
  let i = S.suivi[aujourdhui()] === undefined ? 1 : 0;
  while (S.suivi[cle(ilYa(i))] === 0) { serie++; i++; }
  let record = 0, courant = 0, avant = null;
  for (const k of Object.keys(S.suivi).sort()) {
    if (S.suivi[k] === 0) { courant = avant && joursEntre(avant, k) === 1 ? courant + 1 : 1; avant = k; record = Math.max(record, courant); }
    else { courant = 0; avant = null; }
  }
  return { sans, evite: Math.round(evite), argent, serie, record };
}

const euros = (n) => `${Math.floor(n).toLocaleString('fr-FR')} €`;
const joursRemboursement = () => (coutJour() > 0 ? Math.ceil(PRIX.mois / coutJour()) : null);

function badges() {
  const b = bilan();
  return [
    ['🌅', 'Premier rituel', S.rituels.length >= 1],
    ['☀️', '3 matins gagnés', S.rituels.length >= 3],
    ['🚭', '24 h sans', b.record >= 1],
    ['🔥', '7 jours de suite', b.record >= 7],
    ['🏆', '30 jours de suite', b.record >= 30],
    ['🌊', '5 envies passées', S.enviesPassees >= 5],
    ['🎯', 'Défi 7 jours', Object.keys(S.defi).length >= 7],
    ['💰', '30 € de côté', b.argent >= 30],
  ];
}

/* Jour n du défi : ouvert si le précédent a été fait un jour antérieur. */
function jourOuvert(n) {
  if (n === 1 || S.defi[n]) return true;
  const veille = S.defi[n - 1];
  return Boolean(veille) && veille < aujourdhui();
}
const jourCourant = () => { for (let n = 1; n <= 7; n++) if (!S.defi[n]) return n; return 7; };

function orienter(r) {
  let score = 0;
  if (r.attitude === 'quand') score += 2;
  if (r.attitude === 'peur') score -= 2;
  if (r.produit === 'vape') score += 1;
  if (r.sports.some((s) => ['Musculation', 'Sport de combat', 'Basket'].includes(s))) score += 1;
  if (r.motivation <= 6) score -= 1;
  if (r.tentatives >= 2) score -= 1;
  return score > 0 ? 'defi' : 'accompagnement';
}

/* ---------- Affichage ---------- */
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tete = (titre, sur = '') => `<header><div class="tete"><a class="retour" href="#/accueil">← Accueil</a>${sur ? `<span class="etiquette claire">${sur}</span>` : ''}</div><h1>${titre}</h1></header>`;
const verrou = (texte) => `<div class="carte nuit"><span class="etiquette">Premium</span><p>${texte}</p><a class="btn" href="#/premium">Découvrir l’offre</a></div>`;
const jauge = (v, max) => `<div class="jauge" role="progressbar" aria-valuenow="${Math.round(v)}" aria-valuemin="0" aria-valuemax="${max}"><i style="width:${Math.min(100, (v / max) * 100)}%"></i></div>`;

let toastTimer;
function toast(msg) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.append(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 3500);
}

/* ---------- Minuteurs (arrêtés à chaque changement d'écran) ---------- */
let minuteurs = [];
const chaque = (fn, ms) => { const id = setInterval(fn, ms); minuteurs.push(id); return id; };
const stopMinuteurs = () => { minuteurs.forEach(clearInterval); minuteurs = []; };
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/* ---------- Ambiance sonore générée (aucun fichier audio) ---------- */
let audio = null;
function stopSon() { if (audio) { audio.close(); audio = null; } }
function jouerSon(notes) {
  stopSon();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return toast('Le son n’est pas disponible sur ce navigateur.');
  audio = new Ctx();
  const volume = audio.createGain();
  volume.gain.setValueAtTime(0.0001, audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 2);
  volume.connect(audio.destination);
  notes.forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), lfo = audio.createOscillator(), profondeur = audio.createGain();
    o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.4;
    lfo.frequency.value = 0.1 + i * 0.07; profondeur.gain.value = 0.25;
    lfo.connect(profondeur).connect(g.gain);
    o.connect(g).connect(volume);
    o.start(); lfo.start();
  });
}

async function partager(texte) {
  try {
    if (navigator.share) await navigator.share({ text: texte });
    else { await navigator.clipboard.writeText(texte); toast('Texte copié : colle-le où tu veux.'); }
  } catch (e) {
    if (e.name !== 'AbortError') toast('Partage impossible sur ce navigateur.');
  }
}

const souffle = () => `<div class="souffle"><i></i><b data-souffle>Inspire…</b></div>`;
function animerSouffle() {
  let t = 0;
  chaque(() => {
    t = (t + 1) % 10;
    document.querySelectorAll('[data-souffle]').forEach((e) => { e.textContent = t < 4 ? 'Inspire…' : 'Souffle…'; });
  }, 1000);
}

/* ---------- Profils de démonstration ---------- */
function chargerDemo(qui) {
  S = etatVide();
  S.demo = true;
  const mo = qui === 'mohamed';
  const n = mo ? 6 : 5; // jours déjà vécus
  S.profil = mo
    ? { prenom: 'Mohamed', produit: 'cigarette', quantite: 9, depense: 39, tentatives: 2, motivation: 5, attitude: 'peur', dependance: 6, sports: ['Football'], passions: ['Musique', 'Famille', 'Études'], declencheurs: ['Stress', 'Pauses de travail', 'Amis fumeurs', 'Scroll de Reels', 'Cigarette du matin'], objectif: 'famille', engagement: 'Je veux jouer un match entier avec mon petit frère sans m’arrêter pour tousser.', parcours: 'accompagnement', debut: cle(ilYa(n)) }
    : { prenom: 'Stéphane', produit: 'vape', quantite: 150, depense: 20, tentatives: 0, motivation: 7, attitude: 'quand', dependance: 4, sports: ['Musculation', 'Sport de combat', 'Basket'], passions: ['Musique'], declencheurs: ['Ennui', 'Stress', 'Soirées'], objectif: 'souffle', engagement: '7 jours sans vape. Et je bats mon record au cardio.', parcours: 'defi', debut: cle(ilYa(n)) };
  for (let i = n; i >= 1; i--) {
    S.suivi[cle(ilYa(i))] = mo && i > 3 ? (i === 6 ? 5 : 2) : 0;
    S.defi[n - i + 1] = cle(ilYa(i));
    if (i <= 4) S.rituels.push(cle(ilYa(i)));
  }
  S.sansDepuis = ilYa(mo ? 3 : 5).getTime();
  S.enviesPassees = mo ? 7 : 3;
  S.tirelire = mo ? { nom: 'Une sortie en famille', montant: 60 } : { nom: 'Des gants de boxe', montant: 50 };
  if (!mo) S.perf.avant = { endurance: 6, recuperation: 5, sommeil: 5 };
  S.engagementVu = aujourdhui();
  sauver();
}
