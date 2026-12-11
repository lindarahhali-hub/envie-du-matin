/* Écrans : bienvenue, inscription, accueil, rituel, défi, bilan, envie, rechute, bienfaits. */

/* ================= BIENVENUE ================= */
V.bienvenue = () => `
<main>
  <section class="hero">
    <div class="contenu vitrine">
      <div class="accroche">
        <div class="marque">${icone('soleil')} Envie du matin</div>
        <h1>Nouveau <em>souffle</em></h1>
        <p class="slogan">Moins de fumée aujourd’hui.<br>Plus de vie demain.</p>
        <p>Et si tu arrivais à vaincre cette envie du matin ? Remplace la cigarette ou la vape par ce qui compte pour toi, à ton rythme et sans jugement.</p>
        <div class="rang">
          <a class="btn" href="#/inscription">Commencer gratuitement</a>
          ${S.profil ? '<a class="btn contour" href="#/accueil">Reprendre où j’en étais</a>' : '<button class="btn contour" data-a="demo" data-v="mohamed">Visiter l’appli</button>'}
        </div>
      </div>

      <div class="scene" aria-hidden="true">
        <div class="telephone">
          <div class="ecran-tel">
            <div class="entete-tel">${ART.mountain}<strong>Bons matins,<br>meilleure vie</strong></div>
            <div class="recherche-tel">${icone('loupe')} Chercher…</div>
            <div class="tuiles-tel">
              <div class="t-bleu">${icone('soleil')}Rituel</div>
              <div class="t-violet">${icone('casque')}Musique</div>
              <div class="t-orange">${icone('cible')}Défi</div>
              <div class="t-vert">${icone('ballon')}Foot</div>
            </div>
            <div class="nav-tel">${icone('maison')}${icone('loupe')}${icone('famille')}${icone('personne')}</div>
          </div>
        </div>
        ${[['soleil', 'Réveil', 'orange'], ['souffle', 'Respirer', 'bleu'], ['fusee', 'Démarrer', 'rouge'], ['casque', 'Écouter', 'violet'], ['ballon', 'Bouger', 'bleu'], ['famille', 'Partager', 'vert']]
          .map(([i, l, c], n) => `<div class="bulle b${n + 1} c-${c}">${icone(i)}<span>${l}</span></div>`).join('')}
        <div class="socle"><span>Ton envie</span> → <span>Ton rituel</span> → <span>Ta victoire</span></div>
      </div>
    </div>
  </section>

  <section class="bloc">
    <div class="contenu">
      <h2 class="centre">Fumeur ou sportif ?</h2>
      <div class="compare" id="compare">
        <div>${ART.athlete}</div>
        <div class="devant">${ART.smoker}</div>
        <span class="trait"></span>
        <span class="nom g">Fumeur</span><span class="nom d">Sportif</span>
        <input type="range" min="0" max="100" value="50" aria-label="Faire glisser pour comparer le fumeur et le sportif" data-compare>
      </div>
      <p class="centre">👆 Fais glisser pour passer de l’un à l’autre. De quel côté tu veux être ?</p>
    </div>
  </section>

  <section class="bloc" id="avantapres">
    <div class="contenu">
      <h2>La même journée, deux vies différentes</h2>
      <div class="duel">
        ${DUEL.map(([t, f, s]) => `
          <div class="ligne">
            <div class="titre">${t}</div>
            <div class="cote fumeur"><small>Avec la clope</small>${f}</div>
            <div class="cote sportif"><small>Côté sportif</small>${s}</div>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="bloc" style="padding-top:0">
    <div class="contenu">
      <h2>Ce que l’appli met entre tes mains</h2>
      <div class="grille">
        ${[
          [ART.sunrise, 'Un rituel du matin de 5 minutes', 'Un verre d’eau, une respiration, un son. La première cigarette attend, puis disparaît.'],
          [ART.pitch, 'Le foot pour reprendre ton souffle', 'Des équipes et des fives près de chez toi, entre personnes qui arrêtent.'],
          [ART.music, 'Ta musique contre le stress', 'Une playlist pour chaque moment où l’envie se pointe.'],
          [ART.family, 'Tes proches à tes côtés', 'Ils t’encouragent, et tu leur offres des moments entiers.'],
        ].map(([img, t, d]) => `<article class="carte"><div class="visuel">${img}</div><h3>${t}</h3><p class="doux">${d}</p></article>`).join('')}
      </div>

      <div class="carte citron">
        <h2>🆘 Une envie ? L’aide est toujours gratuite.</h2>
        <p>Minuteur, respiration guidée, idées d’actions et appel au 39 89 : jamais derrière un abonnement.</p>
      </div>

      <div class="carte">
        <h2>Fais le calcul</h2>
        <p>3 paquets par semaine à 13 €, c’est environ <b>170 € par mois</b>. L’abonnement Premium (30 €) est remboursé en 5 à 6 jours sans fumer.</p>
        <p class="doux">Notre objectif : aider 1 fumeur sur 2 à arrêter.</p>
      </div>

      <div class="carte nuit">
        <h2>Visite l’appli en un clic</h2>
        <p class="doux">Deux profils d’exemple, déjà en cours de route.</p>
        <div class="rang">
          <button class="btn" data-a="demo" data-v="mohamed">Mohamed · Accompagnement</button>
          <button class="btn contour" data-a="demo" data-v="stephane">Stéphane · Défi</button>
        </div>
      </div>
      <a class="btn nuit" href="#/inscription">Créer mon parcours</a>
      <p class="petit centre">Cette application ne remplace pas un avis médical. Tabac Info Service : <a href="tel:3989">39 89</a> (gratuit). Détresse psychologique : <a href="tel:3114">3114</a>, urgence : <a href="tel:15">15</a> ou <a href="tel:112">112</a>.<br>
      <a href="#/confidentialite">Confidentialité</a> · <a href="#/cgv">Conditions de vente</a> · Photos : Unsplash</p>
    </div>
  </section>
</main>`;

/* ================= INSCRIPTION ================= */
const nouvelleReponse = () => ({ etape: 0, prenom: '', produit: '', quantite: '', depense: '', tentatives: 0, motivation: 5, attitude: '', fager: {}, sports: [], passions: [], declencheurs: [], objectif: '', engagement: '', email: '', tel: '', okSante: false, okContact: false });
let R = nouvelleReponse();

const puces = (cle_, options, multi = false) => `<div class="puces">${options.map((o) => {
  const [v, l] = Array.isArray(o) ? o : [o, o];
  const actif = multi ? R[cle_].includes(v) : R[cle_] === v;
  return `<button type="button" class="puce" aria-pressed="${actif}" data-a="${multi ? 'basculer' : 'choisir'}" data-k="${cle_}" data-v="${esc(v)}">${l}</button>`;
}).join('')}</div>`;

const champ = (k, label, type = 'text', extra = '') => `<label class="champ">${label}<input type="${type}" data-r="${k}" value="${esc(R[k])}" ${extra}></label>`;

const ETAPES = [
  { titre: 'Faisons connaissance', html: () => `${champ('prenom', 'Ton prénom', 'text', 'autocomplete="given-name" maxlength="30"')}<h3>Tu consommes…</h3>${puces('produit', OPTIONS.produit)}`,
    ok: () => R.prenom.trim() && R.produit },
  { titre: 'Tes habitudes', html: () => `${champ('quantite', R.produit === 'vape' ? 'Bouffées par jour (à peu près)' : 'Cigarettes par jour (3 paquets par semaine ≈ 9)', 'number', 'min="1" max="1000" inputmode="numeric"')}${champ('depense', 'Tu dépenses combien par semaine ? (€)', 'number', 'min="0" max="1000" inputmode="decimal"')}<h3>Combien de fois as-tu déjà essayé d’arrêter ?</h3>${puces('tentatives', [[0, 'Jamais'], [1, '1 fois'], [2, '2 fois ou plus']])}`,
    ok: () => Number(R.quantite) > 0 && R.depense !== '' && Number(R.depense) >= 0 },
  { titre: 'Ta motivation', html: () => `<label class="champ"><span>Envie d’arrêter : <b data-motiv>${R.motivation}</b> / 10</span><input type="range" min="0" max="10" value="${R.motivation}" data-r="motivation"></label><h3>Qu’est-ce qui te ressemble le plus ?</h3>${puces('attitude', OPTIONS.attitude)}`,
    ok: () => R.attitude },
  { titre: 'Ton niveau de dépendance', html: () => `<p class="doux">6 questions inspirées du test de Fagerström. Le résultat est indicatif.</p>${FAGERSTROM.map(([q, reps], i) => `<div class="pile"><h3>${q}</h3><div class="puces">${reps.map(([l], j) => `<button type="button" class="puce" aria-pressed="${R.fager[i] === j}" data-a="fager" data-k="${i}" data-v="${j}">${l}</button>`).join('')}</div></div>`).join('')}`,
    ok: () => Object.keys(R.fager).length === FAGERSTROM.length },
  { titre: 'Ce qui te fait vibrer', html: () => `<h3>Tes sports</h3>${puces('sports', OPTIONS.sports, true)}<h3>Tes passions</h3>${puces('passions', OPTIONS.passions, true)}<h3>Qu’est-ce qui déclenche tes envies ?</h3>${puces('declencheurs', OPTIONS.declencheurs, true)}`,
    ok: () => R.declencheurs.length },
  { titre: 'Pourquoi tu le fais', html: () => `<h3>Ce qui te motive le plus</h3>${puces('objectif', OPTIONS.objectif)}<label class="champ">Ton premier engagement, avec tes mots<textarea rows="3" data-r="engagement" maxlength="200" placeholder="Je veux jouer un match entier sans m’arrêter…">${esc(R.engagement)}</textarea></label>`,
    ok: () => R.objectif && R.engagement.trim() },
  { titre: 'Tes données, ta décision', html: () => `${champ('email', 'E-mail (facultatif)', 'email', 'autocomplete="email"')}${champ('tel', 'Téléphone (facultatif)', 'tel', 'autocomplete="tel"')}
    <label class="coche"><input type="checkbox" data-r="okSante" ${R.okSante ? 'checked' : ''}><span>J’accepte que mes données de santé (consommation, envies, rechutes) soient utilisées pour mon suivi, selon la <a href="#/confidentialite">politique de confidentialité</a>. <b>Obligatoire.</b></span></label>
    <label class="coche"><input type="checkbox" data-r="okContact" ${R.okContact ? 'checked' : ''}><span>J’accepte d’être contacté par e-mail ou téléphone. Obligatoire seulement si tu as rempli un de ces champs.</span></label>`,
    ok: () => R.okSante && (!(R.email || R.tel) || R.okContact) },
];

V.inscription = () => {
  const e = ETAPES[R.etape];
  return `<main class="ecran sans-nav">
    <div class="tete"><button class="lien" data-a="etapeRetour">← Retour</button><span class="petit">Étape ${R.etape + 1} sur ${ETAPES.length}</span></div>
    ${jauge(R.etape + 1, ETAPES.length)}
    <h1>${e.titre}</h1>
    <div class="carte">${e.html()}</div>
    <button class="btn nuit" data-a="etapeSuivante">${R.etape === ETAPES.length - 1 ? 'Découvrir mon parcours' : 'Continuer'}</button>
  </main>`;
};

V.resultat = () => {
  const p = S.profil, t = ton(), d = p.dependance;
  const niveau = d <= 2 ? 'très faible' : d <= 4 ? 'faible' : d === 5 ? 'moyenne' : d <= 7 ? 'forte' : 'très forte';
  return `<main class="ecran sans-nav">
    <div class="visuel">${p.parcours === 'defi' ? ART.athlete : ART.sunrise}</div>
    <span class="etiquette">Ton parcours</span>
    <h1>${t.nom}</h1>
    <p>${t.accroche}</p>
    <div class="carte"><h3>Dépendance : ${niveau} (${d}/10)</h3>${jauge(d, 10)}<p class="doux">Résultat indicatif. Un médecin, un pharmacien ou un tabacologue peut te proposer des substituts nicotiniques, remboursés sur prescription.</p></div>
    <div class="carte citron"><h3>Mon engagement</h3><p>« ${esc(p.engagement)} »</p></div>
    <a class="btn nuit" href="#/accueil">C’est parti</a>
    <button class="lien" data-a="changerParcours">Je préfère le parcours ${p.parcours === 'defi' ? 'Accompagnement' : 'Défi'}</button>
  </main>`;
};

/* ================= ACCUEIL ================= */
V.accueil = () => {
  const b = bilan(), p = S.profil, t = ton(), n = jourCourant(), j = JOURS[n - 1];
  const fait = S.suivi[aujourdhui()];
  const rappel = !S.engagementVu || joursEntre(S.engagementVu, aujourdhui()) >= 7;
  const defiFini = Object.keys(S.defi).length >= 7;
  return `<main class="ecran">
    <header class="banniere">
      ${ART.mountain}
      <span class="etiquette claire">${t.nom}</span>
      <h1>${t.salut(esc(p.prenom))}</h1>
    </header>
    <div class="recherche">
      <label>${icone('loupe')}<input type="search" placeholder="Chercher : respirer, foot, famille…" aria-label="Chercher dans l’application" data-recherche></label>
      <div id="resultats" class="pile"></div>
    </div>
    <nav class="tuiles" aria-label="Raccourcis">
      <a class="t-bleu" href="#/rituel">${icone('soleil')}<b>Rituel</b><span>${S.rituels.includes(aujourdhui()) ? 'Fait ce matin ✓' : '5 min au réveil'}</span></a>
      <a class="t-orange" href="#/${defiFini ? 'bilan' : 'defi'}">${icone('cible')}<b>Défi</b><span>${defiFini ? 'Voir mon bilan' : `Jour ${n} sur 7`}</span></a>
      <a class="t-vert" href="#/communaute">${icone('ballon')}<b>Foot</b><span>Près de chez toi</span></a>
      <a class="t-violet" href="#/musique">${icone('casque')}<b>Musique</b><span>Contre le stress</span></a>
    </nav>

    <section class="carte nuit">
      <div class="compteur"><b>${b.sans}</b><span>jour${b.sans > 1 ? 's' : ''} sans ${estVape() ? 'vapoter' : 'fumer'}</span></div>
      <p class="doux">Série en cours : ${b.serie} · Record : ${b.record}</p>
      <div class="stats">
        <div class="stat"><b>${b.evite.toLocaleString('fr-FR')}</b><span>${unite()} évitées</span></div>
        <div class="stat"><b>${euros(b.argent)}</b><span>économisés</span></div>
        <div class="stat"><b>${S.enviesPassees}</b><span>envies passées</span></div>
      </div>
    </section>

    ${b.argent >= PRIX.mois ? '<div class="carte citron"><h3>🎉 Ton abonnement est déjà remboursé</h3><p class="petit">Tes économies dépassent le prix d’un mois Premium.</p></div>' : ''}

    <section class="carte">
      ${fait === undefined
        ? `<h3>Aujourd’hui, tu as ${estVape() ? 'vapoté' : 'fumé'} ?</h3><div class="rang"><button class="btn" data-a="zero">${t.zero}</button><a class="btn contour" href="#/rechute">Oui, je le note</a></div>`
        : fait === 0
          ? `<h3>✅ Journée sans ${estVape() ? 'vape' : 'cigarette'}</h3><p class="doux">${t.bravo}</p><a class="lien" href="#/rechute">Finalement, j’ai craqué</a>`
          : `<h3>Journée notée</h3><p class="doux">Tes progrès restent là. Demain est une nouvelle chance.</p>`}
    </section>

    <section class="carte citron">
      <h3>Mon engagement</h3>
      <p>« ${esc(p.engagement)} »</p>
      ${rappel ? '<p><b>Tu as tenu ton engagement cette semaine ?</b></p><div class="rang"><button class="btn" data-a="engagement" data-v="oui">Oui !</button><button class="btn" data-a="engagement" data-v="presque">Pas tout à fait</button></div>' : ''}
    </section>

    <a class="carte" href="#/${defiFini ? 'bilan' : 'defi'}" style="text-decoration:none;color:inherit">
      <div class="visuel">${p.parcours === 'defi' ? ART.athlete : ART.pitch}</div>
      <h3>${defiFini ? '🏆 Défi terminé : voir mon bilan' : `${j.icone} ${t.defi} · Jour ${n} : ${j.titre}`}</h3>
      ${jauge(Object.keys(S.defi).length, 7)}
    </a>

    <section class="carte">
      <h3>🐷 Tirelire : ${esc(S.tirelire.nom)}</h3>
      ${jauge(b.argent, S.tirelire.montant)}
      <p class="doux">${euros(b.argent)} sur ${euros(S.tirelire.montant)}${b.argent >= S.tirelire.montant ? ' · Objectif atteint, fais-toi plaisir !' : ''}</p>
      <details><summary class="lien">Changer mon objectif</summary>
        <div class="pile">
          <label class="champ">Je mets de côté pour<input type="text" id="tl-nom" value="${esc(S.tirelire.nom)}" maxlength="40"></label>
          <label class="champ">Montant (€)<input type="number" id="tl-montant" min="1" value="${S.tirelire.montant}"></label>
          <button class="btn nuit" data-a="tirelire">Enregistrer</button>
        </div>
      </details>
    </section>

    <div class="rang">
      <a class="btn contour" href="#/bienfaits">❤️ Bienfaits</a>
      <a class="btn contour" href="#/famille">👨‍👩‍👧 Proches</a>
      <a class="btn contour" href="#/accompagnement">💬 Aide humaine</a>
    </div>

    <section class="carte">
      <h3>Mes badges</h3>
      <div class="badges">${badges().map(([i, l, ok]) => `<div class="badge ${ok ? 'ok' : ''}"><span>${i}</span>${l}${ok ? '' : ' 🔒'}</div>`).join('')}</div>
    </section>
  </main>`;
};

/* ================= RITUEL DU MATIN ================= */
let etapeRituel = 0;
const libelleDelai = () => (S.delai ? `repousser la première ${estVape() ? 'bouffée' : 'cigarette'} de ${S.delai === 60 ? '1 h' : S.delai + ' min'}` : 'des matins sans, tout simplement');

function calendrier() {
  const jours = [];
  for (let i = 27; i >= 0; i--) {
    const d = ilYa(i), k = cle(d);
    const ok = S.rituels.includes(k) || S.suivi[k] === 0;
    jours.push(`<div class="${ok ? 'ok' : ''} ${i === 0 ? 'auj' : ''}" title="${d.toLocaleDateString('fr-FR')}${ok ? ' : matin gagné' : ''}">${d.getDate()}</div>`);
  }
  return `<div class="calendrier">${jours.join('')}</div>`;
}

V.rituel = () => {
  const faitAuj = S.rituels.includes(aujourdhui());
  const etapes = [
    `<div class="visuel">${ART.sunrise}</div><h2>Avant la première ${estVape() ? 'bouffée' : 'cigarette'}, 5 minutes pour toi</h2><p class="doux">Un verre d’eau, une minute de respiration, un morceau de musique.</p><button class="btn nuit" data-a="rituel" data-v="1">${faitAuj ? 'Refaire le rituel' : 'Lancer mon rituel'}</button>`,
    `<span class="etiquette claire">1 / 3</span><div class="centre" style="font-size:5rem">💧</div><h2 class="centre">Bois un grand verre d’eau</h2><p class="doux centre">Tranquillement. Ta journée commence ici.</p><button class="btn nuit" data-a="rituel" data-v="2">C’est bu</button>`,
    `<span class="etiquette claire">2 / 3</span><h2 class="centre">Une minute pour respirer</h2>${souffle()}<div class="chrono" id="chrono">1:00</div><button class="btn nuit" data-a="rituel" data-v="3">Continuer</button>`,
    `<span class="etiquette claire">3 / 3</span><div class="visuel">${ART.music}</div><h2>Ton morceau du réveil</h2><p class="doux">Lance l’ambiance, ou ton titre préféré, et écoute-le jusqu’au bout.</p><button class="btn contour" data-a="son" data-v="reveil">▶️ Lancer l’ambiance Réveil</button><button class="btn" data-a="rituelFait">Rituel fait ✅</button>`,
  ];
  return `<main class="ecran">
    ${tete('Envie du matin')}
    <section class="carte">${etapes[etapeRituel]}</section>
    <section class="carte">
      <h3>🎯 Ton objectif : ${libelleDelai()}</h3>
      <div class="puces">${[[15, '15 min'], [30, '30 min'], [60, '1 h'], [0, 'Arrêt complet']].map(([v, l]) => `<button class="puce" aria-pressed="${S.delai === v}" data-a="delai" data-v="${v}">${l}</button>`).join('')}</div>
      <p class="petit">Monte d’un cran quand tu te sens prêt.</p>
    </section>
    <section class="carte">
      <h3>⏰ Réveil</h3>
      <label class="champ">Heure du rituel<input type="time" id="reveil" value="${esc(S.reveil)}"></label>
      <div class="rang"><button class="btn nuit" data-a="reveil">Activer</button>${S.reveil ? '<button class="btn contour" data-a="reveilOff">Désactiver</button>' : ''}</div>
      <p class="petit">${S.reveil ? `Réveil réglé à ${esc(S.reveil)}. ` : ''}Dans cette version web, il sonne seulement si l’appli reste ouverte. Garde aussi l’alarme de ton téléphone.</p>
    </section>
    <section class="carte"><h3>📅 Mes matins gagnés (4 dernières semaines)</h3>${calendrier()}</section>
  </main>`;
};
V.rituel.apres = () => {
  if (etapeRituel !== 2) return;
  animerSouffle();
  let s = 60;
  chaque(() => {
    if (s > 0) s--;
    const c = document.getElementById('chrono');
    if (c) c.textContent = s ? mmss(s) : 'Bravo !';
  }, 1000);
};

/* ================= DÉFI 7 JOURS ================= */
let jourVu = null;
let note = {};

const curseurs = (quand) => {
  const v = S.perf[quand] || { endurance: 5, recuperation: 5, sommeil: 5 };
  return [['endurance', 'Endurance'], ['recuperation', 'Récupération'], ['sommeil', 'Sommeil']].map(([k, l]) =>
    `<label class="champ"><span>${l} : <b>${v[k]}</b> / 10</span><input type="range" min="0" max="10" value="${v[k]}" id="perf-${k}" data-affiche></label>`).join('') +
    `<button class="btn nuit" data-a="perf" data-v="${quand}">Enregistrer mes mesures</button>`;
};

function activite(n) {
  const type = JOURS[n - 1].action;
  const valider = (label = 'Valider le jour') => (S.defi[n] ? '<p><b>✅ Jour validé</b></p>' : `<button class="btn" data-a="validerJour" data-v="${n}">${label}</button>`);
  if (type === 'journal') {
    const groupe = (k, titre, liste) => `<h3>${titre}</h3><div class="puces">${liste.map((v) => `<button class="puce" aria-pressed="${note[k] === v}" data-a="note" data-k="${k}" data-v="${v}">${v}</button>`).join('')}</div>`;
    return `${groupe('ou', 'Où ?', ['Maison', 'Fac / travail', 'Dehors', 'Soirée'])}${groupe('qui', 'Avec qui ?', ['Seul', 'Amis', 'Collègues', 'Famille'])}${groupe('humeur', 'Humeur ?', ['😌 Calme', '😣 Stressé', '😐 Ennui', '😄 Content'])}
      <p class="petit">Une envie est enregistrée dès que les trois sont choisis.</p>
      ${S.journal.length ? `<ul class="liste">${S.journal.slice(-3).reverse().map((e) => `<li><span>${esc(e.ou)} · ${esc(e.qui)}</span><span>${esc(e.humeur)}</span></li>`).join('')}</ul>` : ''}${valider()}`;
  }
  if (type === 'souffle') return `${souffle()}${valider('J’ai respiré, je valide')}`;
  if (type === 'musique') return `<div class="visuel">${ART.music}</div><button class="btn contour" data-a="son" data-v="stress">▶️ Lancer ma playlist anti-stress</button><a href="#/musique">Voir toutes les playlists</a>${valider()}`;
  if (type === 'foot') return `<div class="visuel">${ART.pitch}</div><a class="btn contour" href="#/communaute">⚽ Voir les équipes près de chez moi</a>${valider('J’ai trouvé mon match')}`;
  if (type === 'phrases') return `<ul class="liste">${PHRASES.map((p) => `<li><span>${p}</span><button class="puce" data-a="partager" data-v="${esc(p)}">Copier</button></li>`).join('')}</ul>${valider('J’ai ma phrase')}`;
  if (type === 'famille') return `<div class="visuel">${ART.family}</div><ul class="liste">${MOMENTS.map((m) => `<li><span>${m}</span></li>`).join('')}</ul>${valider('Moment partagé')}`;
  return `<p>Ton récapitulatif t’attend.</p><a class="btn" href="#/bilan">Voir mon bilan</a>`;
}

V.defi = () => {
  const n = jourVu && jourOuvert(jourVu) ? jourVu : jourCourant();
  const j = JOURS[n - 1], sportif = S.profil.parcours === 'defi';
  const ouvert = jourOuvert(n);
  return `<main class="ecran">
    ${tete(ton().defi, `${Object.keys(S.defi).length} / 7`)}
    ${jauge(Object.keys(S.defi).length, 7)}
    ${sportif && !S.perf.avant ? `<section class="carte nuit"><h3>📊 Avant de commencer : tes mesures</h3><p class="doux">On compare au jour 7.</p>${curseurs('avant')}</section>` : ''}
    <section class="carte">
      <span class="etiquette">Jour ${n}</span>
      <h2>${j.icone} ${j.titre}</h2>
      <p>${j.texte}</p>
      ${ouvert ? activite(n) : '<p class="doux">🔒 Ce jour s’ouvre demain. Tu as bien avancé aujourd’hui.</p>'}
    </section>
    <div class="pile">${JOURS.map((x, i) => {
      const k = i + 1, o = jourOuvert(k);
      return `<button class="jour ${S.defi[k] ? 'fait' : ''} ${k === n ? 'actif' : ''}" data-a="voirJour" data-v="${k}" ${o ? '' : 'disabled'}><span class="num">${S.defi[k] ? '✓' : o ? k : '🔒'}</span><span><b>${x.titre}</b><br><span class="petit">${S.defi[k] ? 'Fait' : o ? 'À toi de jouer' : 'Bientôt débloqué'}</span></span></button>`;
    }).join('')}</div>
  </main>`;
};
V.defi.apres = () => animerSouffle();

/* ================= BILAN JOUR 7 ================= */
function verdict() {
  const { avant, apres } = S.perf;
  const diff = ['endurance', 'recuperation', 'sommeil'].reduce((t, k) => t + apres[k] - avant[k], 0);
  const lignes = [['endurance', 'Endurance'], ['recuperation', 'Récupération'], ['sommeil', 'Sommeil']]
    .map(([k, l]) => `<tr><td>${l}</td><td>${avant[k]}</td><td><b>${apres[k]}</b></td></tr>`).join('');
  const jours = bilan().record;
  const mot = jours >= 7 ? (diff > 0 ? 'Preuve faite. Et tes sensations montent.' : 'Preuve faite : 7 jours tenus. Les sensations suivront, continue de mesurer.') : `${jours} jour${jours > 1 ? 's' : ''} d’affilée. Pas encore 7. La revanche, c’est maintenant.`;
  return `<table><tr><th>Mesure</th><th>Avant</th><th>Jour 7</th></tr>${lignes}</table><h3>Verdict : ${mot}</h3><p class="petit">Ce sont tes propres ressentis, pas une mesure médicale.</p>`;
}

V.bilan = () => {
  const b = bilan(), faites = Object.keys(S.defi).length, sportif = S.profil.parcours === 'defi';
  const complet = faites >= 7;
  return `<main class="ecran">
    ${tete(complet ? 'Ton bilan 🏆' : 'Ton bilan en cours')}
    <section class="carte nuit">
      <div class="visuel">${ART.athlete}</div>
      <div class="stats">
        <div class="stat"><b>${b.sans}</b><span>jours tenus</span></div>
        <div class="stat"><b>${euros(b.argent)}</b><span>économisés</span></div>
        <div class="stat"><b>${faites}/7</b><span>actions faites</span></div>
      </div>
      <button class="btn" data-a="partagerBilan">Partager mon bilan</button>
    </section>
    ${!S.defi[7] && jourOuvert(7) ? '<button class="btn nuit" data-a="validerJour" data-v="7">Valider le jour 7</button>' : ''}
    ${sportif ? `<section class="carte"><h3>📊 Performances</h3>${!S.perf.avant ? '<p class="doux">Pas de mesures de départ. <a href="#/defi">Ajoute-les ici.</a></p>' : S.perf.apres ? verdict() : `<p class="doux">Note tes sensations aujourd’hui pour obtenir ton verdict.</p>${curseurs('apres')}`}</section>` : ''}
    ${complet ? `<section class="carte">
      <h2>${sportif ? 'Niveau suivant. Chiche ?' : 'Et si on continuait ensemble ?'}</h2>
      <div class="rang">${['14 jours', '30 jours', '3 mois'].map((d) => `<button class="btn ${S.defiSuivant === d ? 'nuit' : 'contour'}" data-a="defiSuivant" data-v="${d}">${d}${S.premium ? '' : ' 🔒'}</button>`).join('')}</div>
      ${S.premium ? (S.defiSuivant ? `<p><b>C’est noté : défi ${S.defiSuivant}.</b> Continue de noter tes journées sur l’accueil.</p>` : '') : '<a class="btn" href="#/premium">Voir l’offre Premium</a><p class="petit">Tout ce qui t’aide pendant une envie reste gratuit.</p>'}
    </section>` : '<p class="doux centre">Termine les 7 jours pour débloquer la suite.</p>'}
  </main>`;
};

/* ================= J'AI UNE ENVIE ================= */
let pause = null; // { fin, total }

V.envie = () => {
  const p = S.proche;
  const msg = encodeURIComponent(`${S.profil.prenom} a une grosse envie de ${estVape() ? 'vapoter' : 'fumer'}. Un petit message ou un appel aiderait beaucoup 🙏`);
  return `<main class="ecran">
    ${tete('J’ai une envie', 'Gratuit')}
    <p>${ton().envie}</p>
    <section class="carte nuit centre">
      ${pause ? `${souffle()}<div class="chrono" id="chrono">${mmss(Math.max(0, Math.ceil((pause.fin - Date.now()) / 1000)))}</div><p id="encouragement">${ENCOURAGEMENTS[0]}</p>
        <button class="btn" data-a="enviePassee">L’envie est passée 💪</button><button class="btn contour" data-a="stopPause">Arrêter le minuteur</button>`
      : `<h2>Pause anti-automatisme</h2><p class="doux">Choisis ta durée. On respire ensemble.</p><div class="rang">${[2, 3, 5].map((m) => `<button class="btn" data-a="pause" data-v="${m}">${m} min</button>`).join('')}</div><button class="btn contour" data-a="enviePassee">L’envie est déjà passée</button>`}
    </section>
    <section class="carte"><h3>Fais autre chose, là, maintenant</h3><div class="puces">${ACTIONS_ENVIE.map(([i, l]) => `<button class="puce" data-a="idee" data-v="${l}">${i} ${l}</button>`).join('')}</div>
      <button class="btn contour" data-a="son" data-v="stress">▶️ Musique anti-stress</button></section>
    <section class="carte">
      <h3>🆘 Prévenir un proche de confiance</h3>
      ${p.tel ? `<a class="btn nuit" href="sms:${esc(p.tel)}?body=${msg}">Envoyer un SOS à ${esc(p.nom || 'mon proche')}</a><div class="rang"><a class="btn contour" href="tel:${esc(p.tel)}">Appeler</a><button class="btn contour" data-a="oublierProche">Changer</button></div><p class="petit">Le SMS s’ouvre prêt à partir : c’est toi qui l’envoies.</p>`
      : '<label class="champ">Son prénom<input type="text" id="proche-nom" maxlength="30"></label><label class="champ">Son numéro<input type="tel" id="proche-tel"></label><button class="btn nuit" data-a="proche">Enregistrer</button>'}
    </section>
    <a class="btn" href="tel:3989">📞 39 89 · Tabac Info Service (gratuit)</a>
    <a class="lien centre" href="#/rechute">J’ai fumé / vapoté</a>
    <p class="petit centre">En cas de détresse psychologique : <a href="tel:3114">3114</a>. Urgence : <a href="tel:15">15</a> ou <a href="tel:112">112</a>.</p>
  </main>`;
};
V.envie.apres = () => {
  if (!pause) return;
  animerSouffle();
  let tic = 0;
  chaque(() => {
    const reste = Math.max(0, Math.ceil((pause.fin - Date.now()) / 1000));
    const c = document.getElementById('chrono'), e = document.getElementById('encouragement');
    if (c) c.textContent = mmss(reste);
    if (e) e.textContent = reste ? ENCOURAGEMENTS[Math.floor(++tic / 15) % ENCOURAGEMENTS.length] : 'Tu as tenu toute la pause. Bravo !';
  }, 1000);
};

/* ================= RECHUTE ================= */
V.rechute = () => `<main class="ecran">
  ${tete('On note, et on repart')}
  <p>Une rechute n’efface pas tes progrès. Tes jours gagnés, tes économies et ton record restent là.</p>
  <section class="carte">
    <label class="champ">Combien de ${unite()} aujourd’hui ?<input type="number" id="r-nombre" min="1" value="${estVape() ? 10 : 1}" inputmode="numeric"></label>
    <label class="champ">Qu’est-ce qui s’est passé ?<select id="r-cause">${OPTIONS.declencheurs.map((d) => `<option>${d}</option>`).join('')}</select></label>
    <label class="champ">La prochaine fois, je pourrais… (facultatif)<textarea id="r-plan" rows="2" maxlength="200"></textarea></label>
    <button class="btn nuit" data-a="rechute">Noter et repartir</button>
  </section>
  ${S.rechutes.length ? `<section class="carte"><h3>Ce que tu as appris</h3><ul class="liste">${S.rechutes.slice(-5).reverse().map((r) => `<li><span>${esc(r.cause)}${r.plan ? ` → ${esc(r.plan)}` : ''}</span><span class="petit">${new Date(r.date + 'T12:00').toLocaleDateString('fr-FR')}</span></li>`).join('')}</ul></section>` : ''}
</main>`;

/* ================= BIENFAITS ================= */
V.bienfaits = () => {
  const h = S.sansDepuis ? (maintenant() - S.sansDepuis) / 36e5 : 0;
  return `<main class="ecran">
    ${tete('Ton corps te dit merci')}
    <p class="doux">${S.sansDepuis ? `Sans ${estVape() ? 'vape' : 'tabac'} depuis ${h < 48 ? Math.floor(h) + ' h' : Math.floor(h / 24) + ' jours'}.` : 'Le chrono démarre à ta première journée sans.'}</p>
    ${BIENFAITS.map((b) => `<section class="carte ${h >= b.h && S.sansDepuis ? 'citron' : ''}"><h3>${h >= b.h && S.sansDepuis ? '✅' : '⏳'} Après ${b.quand}</h3><p>${b.quoi}</p>${S.sansDepuis && h < b.h ? jauge(h, b.h) : ''}</section>`).join('')}
    <p class="petit">Repères généraux établis pour l’arrêt du tabac${estVape() ? ' ; ils sont moins documentés pour l’arrêt de la vape' : ''}. Cette application ne remplace pas un avis médical.</p>
  </main>`;
};
