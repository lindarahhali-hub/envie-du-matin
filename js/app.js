/* Navigation et actions. */
const app = document.getElementById('app');
const PUBLIQUES = ['bienvenue', 'inscription', 'confidentialite', 'cgv'];
const SANS_NAV = ['bienvenue', 'inscription', 'resultat', 'confidentialite', 'cgv'];
const ONGLETS = [['accueil', 'maison', 'Accueil'], ['rituel', 'soleil', 'Matin'], ['defi', 'cible', 'Défi'], ['communaute', 'ballon', 'Foot'], ['musique', 'casque', 'Musique'], ['profil', 'personne', 'Profil']];
const RECHERCHE = [
  ['rituel', 'Rituel du matin', 'réveil eau cigarette matin alarme'], ['envie', 'J’ai une envie', 'respirer respiration sos stress aide pause'],
  ['defi', 'Défi des 7 jours', 'objectif jour challenge'], ['communaute', 'Foot près de chez moi', 'football équipe match sport five'],
  ['musique', 'Musique', 'playlist spotify deezer son'], ['famille', 'Famille et proches', 'proche parent sos'],
  ['bienfaits', 'Bienfaits pour le corps', 'santé souffle coeur'], ['accompagnement', 'Aide humaine', '3989 médecin patch psychologue tabacologue'],
  ['bilan', 'Mon bilan', 'économies résultats partager'], ['premium', 'Offre Premium', 'abonnement prix'], ['rechute', 'Noter une rechute', 'craqué fumé vapoté'],
];
const simplifier = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function chercher(texte) {
  const q = simplifier(texte.trim()), zone = document.getElementById('resultats');
  if (!q) { zone.innerHTML = ''; return; }
  const trouves = RECHERCHE.filter(([, titre, mots]) => simplifier(titre + ' ' + mots).includes(q));
  zone.innerHTML = trouves.length ? trouves.map(([h, titre]) => `<a class="resultat" href="#/${h}">${titre} →</a>`).join('') : '<p class="petit">Rien trouvé. Essaie « respirer » ou « foot ».</p>';
}

const page = () => location.hash.replace(/^#\/?/, '') || (S.profil ? 'accueil' : 'bienvenue');

function afficher(garderDefilement = false) {
  let p = page();
  if (!V[p]) p = 'bienvenue';
  if (!S.profil && !PUBLIQUES.includes(p)) p = 'bienvenue';
  const y = window.scrollY;
  stopMinuteurs();
  const nav = S.profil && !SANS_NAV.includes(p);
  app.innerHTML = V[p]() + (nav ? `
    ${p === 'envie' ? '' : '<a class="fab" href="#/envie">🆘 J’ai une envie</a>'}
    <nav class="nav" aria-label="Navigation principale">${ONGLETS.map(([h, i, l]) => `<a href="#/${h}" ${p === h ? 'aria-current="page"' : ''}>${icone(i)}${l}</a>`).join('')}</nav>` : '');
  V[p].apres?.();
  window.scrollTo(0, garderDefilement ? y : 0);
}
const rafraichir = () => afficher(true);
const aller = (p) => { if (page() === p) afficher(); else location.hash = '#/' + p; };

window.addEventListener('hashchange', () => {
  stopSon(); enLecture = null; confirmeEffacement = false;
  if (page() !== 'rituel') etapeRituel = 0;
  if (page() !== 'envie') pause = null;
  afficher();
});

/* ---------- Actions ---------- */
A.defiler = (v) => document.getElementById(v)?.scrollIntoView();
A.demo = (v) => {
  if (S.profil && !S.demo && !confirm('Remplacer tes données par le profil d’exemple ?')) return;
  chargerDemo(v); jourVu = null; aller('accueil');
};

/* Inscription */
A.choisir = (v, el) => { const k = el.dataset.k; R[k] = k === 'tentatives' ? Number(v) : v; rafraichir(); };
A.basculer = (v, el) => { const l = R[el.dataset.k]; const i = l.indexOf(v); i < 0 ? l.push(v) : l.splice(i, 1); rafraichir(); };
A.fager = (v, el) => { R.fager[el.dataset.k] = Number(v); rafraichir(); };
A.etapeRetour = () => { if (R.etape === 0) return aller('bienvenue'); R.etape--; afficher(); };
A.etapeSuivante = () => {
  if (!ETAPES[R.etape].ok()) return toast(R.etape === ETAPES.length - 1 ? 'Coche les cases de consentement pour continuer.' : 'Il manque une réponse sur cet écran.');
  if (R.etape < ETAPES.length - 1) { R.etape++; return afficher(); }
  const dependance = Object.entries(R.fager).reduce((t, [i, j]) => t + FAGERSTROM[i][1][j][1], 0);
  S = etatVide();
  S.profil = {
    prenom: R.prenom.trim(), produit: R.produit, quantite: Number(R.quantite), depense: Number(R.depense), tentatives: R.tentatives,
    motivation: Number(R.motivation), attitude: R.attitude, dependance, sports: R.sports, passions: R.passions, declencheurs: R.declencheurs,
    objectif: R.objectif, engagement: R.engagement.trim(), email: R.email, tel: R.tel, parcours: orienter(R), debut: aujourdhui(),
    consentement: { sante: aujourdhui(), contact: R.okContact },
  };
  S.engagementVu = aujourdhui();
  sauver(); R = nouvelleReponse(); jourVu = null; aller('resultat');
};
A.changerParcours = () => { S.profil.parcours = S.profil.parcours === 'defi' ? 'accompagnement' : 'defi'; sauver(); rafraichir(); };

/* Suivi */
A.zero = () => {
  S.suivi[aujourdhui()] = 0;
  S.sansDepuis ||= maintenant().getTime();
  sauver(); rafraichir(); toast(ton().bravo);
};
A.engagement = (v) => { S.engagementVu = aujourdhui(); sauver(); rafraichir(); toast(v === 'oui' ? 'Bravo, tu tiens parole 👏' : 'Merci pour ta franchise. On repart cette semaine.'); };
A.tirelire = () => {
  const nom = document.getElementById('tl-nom').value.trim(), montant = Number(document.getElementById('tl-montant').value);
  if (!nom || !(montant > 0)) return toast('Donne un nom et un montant à ta tirelire.');
  S.tirelire = { nom, montant }; sauver(); rafraichir();
};
A.rechute = () => {
  const n = Math.round(Number(document.getElementById('r-nombre').value));
  if (!(n > 0)) return toast('Indique un nombre.');
  S.suivi[aujourdhui()] = n;
  S.sansDepuis = null;
  S.rechutes.push({ date: aujourdhui(), cause: document.getElementById('r-cause').value, plan: document.getElementById('r-plan').value.trim() });
  sauver(); aller('accueil'); setTimeout(() => toast('C’est noté. Tes progrès sont toujours là.'), 50);
};

/* Rituel */
A.rituel = (v) => { stopSon(); etapeRituel = Number(v); afficher(); };
A.rituelFait = () => {
  if (!S.rituels.includes(aujourdhui())) S.rituels.push(aujourdhui());
  sauver(); stopSon(); etapeRituel = 0; afficher(); toast('Rituel fait ✅ Ce matin est à toi.');
};
A.delai = (v) => { S.delai = Number(v); sauver(); rafraichir(); };
A.reveil = () => {
  const h = document.getElementById('reveil').value;
  if (!h) return toast('Choisis une heure.');
  S.reveil = h; S.reveilSonne = ''; sauver(); rafraichir(); toast(`Réveil réglé à ${h}.`);
};
A.reveilOff = () => { S.reveil = ''; sauver(); rafraichir(); };

/* Défi */
A.voirJour = (v) => { jourVu = Number(v); afficher(); };
A.validerJour = (v) => {
  const n = Number(v);
  if (!jourOuvert(n)) return;
  S.defi[n] = aujourdhui(); jourVu = n; sauver(); rafraichir();
  toast(n === 7 ? 'Défi terminé 🏆' : `Jour ${n} validé. Le suivant s’ouvre demain.`);
};
A.note = (v, el) => {
  note[el.dataset.k] = v;
  if (note.ou && note.qui && note.humeur) { S.journal.push({ ...note, date: aujourdhui() }); note = {}; sauver(); toast('Envie notée.'); }
  rafraichir();
};
A.perf = (v) => {
  S.perf[v] = Object.fromEntries(['endurance', 'recuperation', 'sommeil'].map((k) => [k, Number(document.getElementById('perf-' + k).value)]));
  sauver(); rafraichir(); toast('Mesures enregistrées.');
};
A.defiSuivant = (v) => { if (!S.premium) return aller('premium'); S.defiSuivant = v; sauver(); rafraichir(); };
A.partagerBilan = () => { const b = bilan(); partager(`Mon bilan « Envie du matin » : ${b.sans} jours tenus, ${euros(b.argent)} économisés, ${Object.keys(S.defi).length} actions faites 💪`); };

/* Envie */
A.pause = (v) => { pause = { fin: Date.now() + Number(v) * 60000 }; afficher(); };
A.stopPause = () => { pause = null; afficher(); };
A.enviePassee = () => { S.enviesPassees++; pause = null; sauver(); stopSon(); aller('accueil'); setTimeout(() => toast('Une envie de moins. Bien joué 💪'), 50); };
A.idee = (v) => toast(`Vas-y : ${v.toLowerCase()}. Reviens après.`);
A.oublierProche = () => { S.proche = { nom: '', tel: '', accord: false }; sauver(); rafraichir(); };
A.proche = () => {
  const nom = document.getElementById('proche-nom').value.trim();
  const tel = document.getElementById('proche-tel').value.replace(/[^\d+]/g, '');
  if (tel.length < 6) return toast('Indique un numéro valide.');
  const accord = document.getElementById('proche-accord')?.checked ?? S.proche.accord;
  S.proche = { nom, tel, accord }; sauver(); rafraichir(); toast('Proche enregistré.');
};

/* Musique et partage */
A.son = (v) => {
  const l = PLAYLISTS.find((x) => x.id === v);
  jouerSon(l.notes); enLecture = v;
  if (page() === 'musique') rafraichir();
  toast(`Ambiance ${l.titre} en cours.`);
};
A.stopSon = () => { stopSon(); enLecture = null; rafraichir(); };
A.partager = (v) => partager(v);

/* Communauté */
A.ville = () => { S.ville = document.getElementById('ville').value.trim(); sauver(); rafraichir(); };
A.rejoindre = (v) => toast(`Démo : ta demande pour « ${v} » serait envoyée.`);
A.applaudir = (v) => {
  if (!S.premium) return toast('Applaudir fait partie de Premium.');
  const n = Number(v), i = S.applaudi.indexOf(n);
  i < 0 ? S.applaudi.push(n) : S.applaudi.splice(i, 1); sauver(); rafraichir();
};
A.message = () => { const m = document.getElementById('message').value.trim(); if (!m) return; S.messages.push(m); sauver(); rafraichir(); };

/* Abonnement */
A.formule = (v) => { formule = v; rafraichir(); };
A.abonner = () => {
  if (!document.getElementById('ok-cgv').checked) return toast('Accepte les conditions de vente pour continuer.');
  S.premium = { formule, depuis: aujourdhui() }; sauver(); aller('profil'); setTimeout(() => toast('Premium activé (simulation).'), 50);
};
A.resilier = () => { S.premium = null; S.defiSuivant = null; sauver(); aller('profil'); setTimeout(() => toast('Abonnement résilié.'), 50); };
A.solidaire = () => toast('Merci pour ton geste ! Démo : aucun paiement effectué.');

/* Données */
A.exporter = () => {
  const lien = document.createElement('a');
  lien.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
  lien.download = 'mes-donnees-envie-du-matin.json';
  lien.click();
  URL.revokeObjectURL(lien.href);
};
A.effacer = () => {
  if (!confirmeEffacement) { confirmeEffacement = true; return rafraichir(); }
  localStorage.removeItem(CLE); S = etatVide(); R = nouvelleReponse(); aller('bienvenue');
};
A.avancer = () => { S.decalage++; jourVu = null; sauver(); rafraichir(); toast('Un jour de plus.'); };

/* ---------- Écouteurs ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]');
  if (!el) return;
  e.preventDefault();
  A[el.dataset.a]?.(el.dataset.v, el);
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.r) {
    R[el.dataset.r] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
    if (el.dataset.r === 'motivation') document.querySelector('[data-motiv]').textContent = el.value;
  }
  if ('affiche' in el.dataset) el.parentElement.querySelector('b').textContent = el.value;
  if ('recherche' in el.dataset) chercher(el.value);
  if ('compare' in el.dataset) el.parentElement.style.setProperty('--p', el.value + '%');
});

/* Réveil : actif tant que l'application est ouverte. */
setInterval(() => {
  if (!S.profil || !S.reveil) return;
  const d = new Date(), h = d.toTimeString().slice(0, 5);
  if (h === S.reveil && S.reveilSonne !== cle(d)) {
    S.reveilSonne = cle(d); sauver();
    etapeRituel = 0; aller('rituel');
    setTimeout(() => { jouerSon(PLAYLISTS[0].notes); toast('⏰ Debout ! C’est l’heure de ton rituel.'); }, 100);
  }
}, 10000);

afficher();
