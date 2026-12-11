/* Écrans : communauté, musique, famille, accompagnement, profil, premium, pages légales. */

/* ================= COMMUNAUTÉ FOOT ================= */
V.communaute = () => {
  const p = S.premium, ville = S.ville || 'ta ville';
  return `<main class="ecran">
    ${tete('Le foot près de chez toi', 'Démo')}
    <div class="visuel">${ART.pitch}</div>
    <section class="carte">
      <label class="champ">Ta ville<input type="text" id="ville" value="${esc(S.ville)}" placeholder="Ex. : Lyon" maxlength="40"></label>
      <button class="btn nuit" data-a="ville">Chercher</button>
      <p class="petit">Équipes, messages et victoires ci-dessous : exemples fictifs.</p>
    </section>
    <h2>Matchs autour de ${esc(ville)}</h2>
    ${EQUIPES.map((e) => `<section class="carte"><h3>⚽ ${e.nom}</h3><p class="doux">${e.quand} · ${e.ou} · ${e.places} place${e.places > 1 ? 's' : ''}</p>${p ? `<button class="btn" data-a="rejoindre" data-v="${esc(e.nom)}">Rejoindre</button>` : '<a class="btn contour" href="#/premium">🔒 Rejoindre avec Premium</a>'}</section>`).join('')}
    <h2>Petites victoires</h2>
    ${VICTOIRES.map((v, i) => { const a = S.applaudi.includes(i); return `<section class="carte"><p><b>${v.qui}</b> : ${v.quoi}</p><button class="puce" aria-pressed="${a}" data-a="applaudir" data-v="${i}">👏 ${v.n + (a ? 1 : 0)}</button></section>`; }).join('')}
    <h2>Discussion · ${esc(ville)}</h2>
    <section class="carte">
      <ul class="liste"><li><span><b>Sofia</b> : Qui est chaud pour un five mardi ?</span></li><li><span><b>Mehdi</b> : Moi ! Jour 4 sans fumer 💪</span></li>${S.messages.map((m) => `<li><span><b>Toi</b> : ${esc(m)}</span></li>`).join('')}</ul>
      ${p ? '<label class="champ">Ton message<input type="text" id="message" maxlength="200"></label><button class="btn nuit" data-a="message">Envoyer</button>' : '<p class="doux">Tu peux lire gratuitement. Pour participer, passe en Premium.</p>'}
    </section>
    ${p ? '' : verrou('Rejoins les matchs, écris dans le groupe et partage tes victoires.')}
  </main>`;
};

/* ================= MUSIQUE ================= */
let enLecture = null;
V.musique = () => `<main class="ecran">
  ${tete('Ta musique')}
  <div class="visuel">${ART.music}</div>
  ${PLAYLISTS.map((l) => {
    const ok = l.gratuit || S.premium;
    return `<section class="carte"><h3>${l.icone} ${l.titre} ${l.gratuit ? '' : '<span class="etiquette claire">Premium</span>'}</h3><p class="doux">${l.desc}</p>
      ${ok ? `<div class="rang">${enLecture === l.id ? '<button class="btn nuit" data-a="stopSon">⏹ Arrêter</button>' : `<button class="btn" data-a="son" data-v="${l.id}">▶️ Écouter</button>`}</div>
      <p class="petit">Chercher sur <a href="https://open.spotify.com/search/${encodeURIComponent(l.q)}" target="_blank" rel="noopener">Spotify</a> ou <a href="https://www.deezer.com/search/${encodeURIComponent(l.q)}" target="_blank" rel="noopener">Deezer</a></p>` : '<a class="btn contour" href="#/premium">🔒 Débloquer</a>'}</section>`;
  }).join('')}
  <section class="carte nuit centre"><h3>Respiration guidée en musique</h3>${souffle()}<button class="btn" data-a="son" data-v="stress">▶️ Avec le son</button></section>
  <p class="petit">Les sons sont des ambiances générées par l’appli. La connexion à ton compte Spotify ou Deezer arrivera plus tard.</p>
</main>`;
V.musique.apres = () => animerSouffle();

/* ================= FAMILLE ================= */
const resume = () => { const b = bilan(); return `Mes nouvelles : ${b.sans} jours sans ${estVape() ? 'vapoter' : 'fumer'}, ${euros(b.argent)} économisés. Un mot d’encouragement ? 🙂`; };
V.famille = () => `<main class="ecran">
  ${tete('Famille et proches')}
  <div class="visuel">${ART.family}</div>
  ${S.premium ? `<section class="carte">
      <h3>Un proche suit tes progrès</h3>
      <label class="champ">Son prénom<input type="text" id="proche-nom" value="${esc(S.proche.nom)}" maxlength="30"></label>
      <label class="champ">Son numéro<input type="tel" id="proche-tel" value="${esc(S.proche.tel)}"></label>
      <label class="coche"><input type="checkbox" id="proche-accord" ${S.proche.accord ? 'checked' : ''}><span>J’accepte de partager mes jours tenus et mes économies avec ce proche. Je peux retirer mon accord à tout moment.</span></label>
      <button class="btn nuit" data-a="proche">Enregistrer</button>
      ${S.proche.accord && S.proche.tel ? `<a class="btn" href="sms:${esc(S.proche.tel)}?body=${encodeURIComponent(resume())}">Envoyer mes progrès</a>` : ''}
    </section>
    <section class="carte citron"><h3>💌 Exemple d’encouragement</h3><p>« On est fiers de toi. Dimanche, c’est toi qui choisis le menu ! »</p></section>`
    : verrou('Un proche suit tes progrès (avec ton accord) et t’envoie des encouragements.')}
  <section class="carte"><h3>Des moments à partager</h3><ul class="liste">${MOMENTS.map((m) => `<li><span>${m}</span><button class="puce" data-a="partager" data-v="Ça te dit ? ${esc(m)} 🙂">Inviter</button></li>`).join('')}</ul></section>
  <a class="btn contour" href="#/envie">🆘 SOS envie (gratuit)</a>
</main>`;

/* ================= ACCOMPAGNEMENT HUMAIN ================= */
V.accompagnement = () => `<main class="ecran">
  ${tete('Aide humaine')}
  <section class="carte nuit"><h3>📞 Tabac Info Service</h3><p>Des tabacologues t’écoutent. Le service est gratuit.</p><a class="btn" href="tel:3989">Appeler le 39 89</a></section>
  <section class="carte"><h3>💬 Chat et appel avec un accompagnant</h3>
    ${SERVICES.accompagnant24h ? (S.premium ? '<p>Disponible 24h/24, 7j/7.</p>' : '<a class="btn" href="#/premium">Débloquer avec Premium</a>') : '<span class="etiquette claire">Bientôt disponible</span><p class="doux">Ce service n’est pas encore ouvert. En attendant, le 39 89 et les exercices ci-dessous sont là pour toi.</p>'}</section>
  <section class="carte"><h3>🧠 Séances de psychologie comportementale</h3>
    ${SERVICES.psychologues ? '<p>2 séances par mois avec Premium.</p>' : '<span class="etiquette claire">Bientôt disponible</span><p class="doux">Nous préparons des séances avec des professionnels.</p>'}</section>
  <section class="carte"><h3>🌙 La nuit, en attendant quelqu’un</h3>${souffle()}<p class="doux">Puis nomme 5 choses que tu vois, 4 que tu touches, 3 que tu entends.</p><a class="btn contour" href="#/envie">Lancer une pause guidée</a></section>
  <section class="carte"><h3>🩺 Substituts nicotiniques</h3><p>Patchs, gommes, pastilles : demande à un médecin, un pharmacien ou un tabacologue. Ils sont remboursés sur prescription.</p><p class="petit">Évite les cigarettes « aux plantes » ou « sans tabac » : elles brûlent et produisent des goudrons et du monoxyde de carbone. La vape à 0 mg n’est qu’une étape de transition.</p></section>
  <section class="carte"><h3>❗ Tu ne vas pas bien ?</h3><p>Appelle le <a href="tel:3114">3114</a> (prévention du suicide), ou le <a href="tel:15">15</a> / <a href="tel:112">112</a> en urgence.</p></section>
  <p class="petit centre">Cette application ne remplace pas un avis médical.</p>
</main>`;

/* ================= PROFIL ================= */
let confirmeEffacement = false;
V.profil = () => {
  const p = S.profil, b = bilan(), pr = S.premium;
  const objectif = OPTIONS.objectif.find((o) => o[0] === p.objectif)?.[1] || '';
  return `<main class="ecran">
    ${tete('Mon profil', pr ? 'Premium' : 'Gratuit')}
    <section class="carte"><h2>${esc(p.prenom)}</h2><p class="doux">Parcours ${ton().nom} · ${p.produit} · dépendance ${p.dependance}/10</p><p>Ma motivation : ${objectif}</p><p class="doux">Déclencheurs : ${p.declencheurs.map(esc).join(', ')}</p>
      <button class="btn contour" data-a="changerParcours">Passer au parcours ${p.parcours === 'defi' ? 'Accompagnement' : 'Défi'}</button></section>

    <section class="carte nuit"><h3>Mon abonnement</h3>
      ${pr ? `<p>Premium · ${pr.formule === 'trimestre' ? '75 € pour 3 mois' : '30 € par mois'} (simulation, rien n’est débité)</p>${joursEntre(pr.depuis, aujourdhui()) <= 14 ? '<p class="doux">Droit de rétractation : 14 jours à partir de la souscription.</p>' : ''}<a class="btn contour" href="#/resilier">Résilier mon abonnement</a>`
      : '<p class="doux">Tu es sur l’offre gratuite.</p><a class="btn" href="#/premium">Découvrir Premium</a>'}</section>

    ${pr ? `<section class="carte"><h3>📈 Mon bilan du mois</h3><p>${b.sans} jours sans, record de ${b.record}, ${euros(b.argent)} économisés, ${S.enviesPassees} envies passées.</p><p class="doux">Ton déclencheur à surveiller : <b>${esc(S.rechutes.at(-1)?.cause || p.declencheurs[0])}</b>.</p></section>` : ''}

    <section class="carte"><h3>🎁 Parrainage</h3><p class="doux">Un mois offert pour chaque ami fumeur inscrit.</p><button class="btn contour" data-a="partager" data-v="J’arrête la clope avec « Envie du matin ». Tu viens ?">Inviter un ami</button></section>

    <section class="carte"><h3>🔒 Mes données</h3>
      <button class="btn contour" data-a="exporter">Télécharger mes données</button>
      <button class="btn danger" data-a="effacer">${confirmeEffacement ? 'Confirmer : tout effacer définitivement' : 'Effacer toutes mes données'}</button>
      <a href="#/confidentialite">Politique de confidentialité</a><a href="#/cgv">Conditions générales de vente</a></section>

    <section class="carte"><h3>🧪 Mode démonstration</h3><p class="doux">Pour tester les jours suivants sans attendre.${S.decalage ? ` Avance actuelle : ${S.decalage} jour(s).` : ''}</p>
      <button class="btn contour" data-a="avancer">Avancer d’un jour</button><a class="btn contour" href="#/bienvenue">Revoir la page d’accueil</a></section>
    <p class="petit centre">Cette application ne remplace pas un avis médical.</p>
  </main>`;
};

/* ================= PREMIUM ================= */
let formule = 'mois';
V.premium = () => {
  const reussi = bilan().record >= 30, j = joursRemboursement();
  return `<main class="ecran">
    ${tete('Va plus loin avec Premium')}
    <div class="visuel">${ART.athlete}</div>
    ${j ? `<div class="carte citron"><h3>Remboursé en ${j} jour${j > 1 ? 's' : ''} sans ${estVape() ? 'vapoter' : 'fumer'}</h3><p class="petit">D’après tes dépenses : environ ${euros(coutJour() * 30)} par mois.</p></div>` : ''}
    <section class="carte"><table><tr><th>Fonction</th><th>Gratuit</th><th>Premium</th></tr>${TABLEAU.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table><p class="petit">Tout ce qui t’aide pendant une envie reste gratuit.</p></section>
    ${S.premium ? '<div class="carte nuit"><h3>✅ Tu es déjà Premium</h3><a class="btn" href="#/profil">Gérer mon abonnement</a></div>' : `
    <section class="carte">
      <div class="rang"><button class="btn ${formule === 'mois' ? 'nuit' : 'contour'}" aria-pressed="${formule === 'mois'}" data-a="formule" data-v="mois">30 € / mois</button><button class="btn ${formule === 'trimestre' ? 'nuit' : 'contour'}" aria-pressed="${formule === 'trimestre'}" data-a="formule" data-v="trimestre">75 € / 3 mois<br><s>90 €</s></button></div>
      ${reussi ? `<p><b>🏆 Défi réussi : ton prochain mois à ${PRIX.moisDefiReussi} €.</b></p>` : '<p class="petit">Après 30 jours sans fumer, le mois suivant est à moitié prix.</p>'}
      <label class="coche"><input type="checkbox" id="ok-cgv"><span>J’accepte les <a href="#/cgv">conditions générales de vente</a>. J’ai 14 jours pour me rétracter.</span></label>
      <button class="btn" data-a="abonner">Essayer Premium (simulation)</button>
      <p class="petit">Version de démonstration : aucun paiement n’est effectué. Le paiement passera par Stripe (web) ou App Store / Google Play. Résiliation en 3 clics.</p>
    </section>`}
    <section class="carte"><h3>🤲 Offre un mois à quelqu’un qui n’a pas les moyens</h3><button class="btn contour" data-a="solidaire">Offrir un mois (30 €)</button></section>
  </main>`;
};

V.resilier = () => `<main class="ecran">
  ${tete('Résilier Premium')}
  <section class="carte">${S.premium ? '<p>Tu gardes le rituel, le défi des 7 jours, ton compteur et toute l’aide pendant les envies.</p><button class="btn danger" data-a="resilier">Confirmer la résiliation</button><a class="btn nuit" href="#/profil">Garder mon abonnement</a>' : '<p>Tu n’as pas d’abonnement en cours.</p>'}</section>
</main>`;

/* ================= PAGES LÉGALES ================= */
const retourLegal = () => `<a class="retour" href="#/${S.profil ? 'profil' : R.etape ? 'inscription' : 'bienvenue'}">← Retour</a>`;

V.confidentialite = () => `<main class="ecran sans-nav">
  ${retourLegal()}
  <h1>Politique de confidentialité</h1>
  <div class="carte nuit"><p>Projet à faire valider par un juriste avant toute mise en ligne.</p></div>
  <section class="carte">
    <h3>Ce que nous collectons</h3><p>Prénom, habitudes de consommation, réponses au test, envies, rechutes, et si tu le souhaites e-mail et téléphone. Certaines sont des données de santé.</p>
    <h3>Pourquoi</h3><p>Uniquement pour ton suivi. Base légale : ton consentement explicite.</p>
    <h3>Où</h3><p>Dans cette version, tes données restent dans ton navigateur, sur ton appareil. Elles ne sont envoyées à aucun serveur et ne sont pas chiffrées. La police d’écriture est chargée depuis Google Fonts et les photos depuis Unsplash : ces deux services reçoivent ton adresse IP.</p>
    <h3>Tes droits (RGPD)</h3><p>Accès, rectification, portabilité et effacement depuis Profil → Mes données. Tu peux retirer ton consentement à tout moment en effaçant tes données. Tu peux saisir la CNIL.</p>
    <h3>Responsable du traitement</h3><p>[Nom, adresse et contact à compléter]</p>
  </section>
</main>`;

V.cgv = () => `<main class="ecran sans-nav">
  ${retourLegal()}
  <h1>Conditions générales de vente</h1>
  <div class="carte nuit"><p>Projet à faire valider par un juriste avant toute mise en ligne.</p></div>
  <section class="carte">
    <h3>Offres</h3><p>Premium : 30 € par mois, ou 75 € pour 3 mois. Prix TTC.</p>
    <h3>Résiliation</h3><p>En 3 clics depuis l’appli : Profil → Résilier mon abonnement → Confirmer.</p>
    <h3>Rétractation</h3><p>Tu as 14 jours après la souscription pour te rétracter et être remboursé, dans les conditions prévues par le Code de la consommation.</p>
    <h3>Paiement</h3><p>Stripe (web), App Store ou Google Play.</p>
    <h3>Santé</h3><p>Cette application ne remplace pas un avis médical.</p>
    <h3>Vendeur</h3><p>[Raison sociale, SIREN et adresse à compléter]</p>
  </section>
</main>`;
