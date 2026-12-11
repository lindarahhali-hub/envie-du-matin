/* Contenus de l'application. */

/* Passer à true uniquement quand le service existe réellement. */
const SERVICES = { accompagnant24h: false, psychologues: false };

const PRIX = { mois: 30, trimestre: 75, moisDefiReussi: 15 };

const DUEL = [
  ['🌅 Le matin', 'La première cigarette avant même un verre d’eau.', 'Un verre d’eau, une grande respiration, un son qui réveille.'],
  ['⚽ Sur le terrain', 'À bout de souffle au bout de quelques sprints.', 'Le souffle pour suivre l’action jusqu’au coup de sifflet.'],
  ['😮‍💨 Face au stress', 'Une pause dehors, et l’envie qui revient vite.', 'Respiration, musique, quelques jongles : tu reprends la main.'],
  ['💶 L’argent', 'Il part en fumée, paquet après paquet.', 'Il remplit ta tirelire : sortie en famille, nouveaux crampons.'],
  ['👨‍👩‍👧 Les proches', 'Des moments coupés pour aller fumer.', 'Des moments entiers, du début à la fin.'],
];

const OPTIONS = {
  produit: [['cigarette', '🚬 Cigarette'], ['vape', '💨 Vape'], ['les deux', '🔁 Les deux']],
  attitude: [['peur', 'J’aimerais arrêter, mais j’ai peur d’échouer'], ['quand', 'J’arrête quand je veux'], ['sais pas', 'Je ne sais pas encore']],
  sports: ['Football', 'Musculation', 'Sport de combat', 'Basket', 'Course', 'Aucun pour l’instant'],
  passions: ['Musique', 'Famille', 'Études', 'Jeux vidéo', 'Cuisine', 'Voyages'],
  declencheurs: ['Stress', 'Cigarette du matin', 'Pauses de travail', 'Amis fumeurs', 'Scroll de Reels', 'Après le repas', 'Ennui', 'Soirées'],
  objectif: [['diplome', '🎓 Mon diplôme'], ['metier', '💼 Mon métier'], ['famille', '👨‍👩‍👧 Ma famille'], ['souffle', '🫁 Mon souffle au sport'], ['serenite', '🧘 Ma sérénité']],
};

const FAGERSTROM = [
  ['Combien de temps après ton réveil prends-tu ta première cigarette (ou bouffée) ?', [['Moins de 5 min', 3], ['6 à 30 min', 2], ['31 à 60 min', 1], ['Plus d’1 h', 0]]],
  ['Est-ce difficile de t’abstenir là où c’est interdit ?', [['Oui', 1], ['Non', 0]]],
  ['À laquelle renoncerais-tu le plus difficilement ?', [['La première du matin', 1], ['Une autre', 0]]],
  ['Combien de cigarettes par jour ? (vape : moments où tu vapotes)', [['10 ou moins', 0], ['11 à 20', 1], ['21 à 30', 2], ['31 ou plus', 3]]],
  ['Fumes-tu davantage le matin que le reste de la journée ?', [['Oui', 1], ['Non', 0]]],
  ['Fumes-tu même quand tu es malade et au lit ?', [['Oui', 1], ['Non', 0]]],
];

/* Textes qui changent selon le parcours. */
const TON = {
  accompagnement: {
    nom: 'Accompagnement',
    accroche: 'On avance ensemble, un matin après l’autre. Tu n’as rien à prouver à personne.',
    salut: (p) => `Salut ${p}, content de te voir 👋`,
    envie: 'C’est normal. Une envie monte, puis redescend. Reste avec moi quelques minutes.',
    zero: 'Non, pas aujourd’hui 🎉',
    bravo: 'Bravo. Chaque journée comme celle-ci compte, vraiment.',
    defi: 'Défi des 7 jours',
  },
  defi: {
    nom: 'Défi',
    accroche: 'Tu dis que tu arrêtes quand tu veux ? Prouve-le. 7 jours, des mesures, un verdict.',
    salut: (p) => `${p}, prêt à battre ton record ? 🔥`,
    envie: 'L’envie te teste. Elle dure quelques minutes. Toi, tu tiens plus longtemps. Chiche ?',
    zero: 'Zéro. Je tiens 💪',
    bravo: 'Solide. C’est toi qui décides, et ça se voit.',
    defi: '7 jours sans vape',
  },
};

const JOURS = [
  { titre: 'Observer', icone: '🔎', texte: 'Aujourd’hui, tu ne changes rien : tu observes. À chaque envie, note en un tap où tu es, avec qui et ton humeur.', action: 'journal' },
  { titre: 'Respirer', icone: '🫁', texte: 'Avant de décider si tu fumes, prends une minute de respiration guidée. Inspire 4 secondes, souffle 6 secondes.', action: 'souffle' },
  { titre: 'Musique', icone: '🎧', texte: 'Lance ta playlist anti-stress et écoute un morceau en entier avant toute autre chose.', action: 'musique' },
  { titre: 'Football', icone: '⚽', texte: 'Trouve une équipe ou un five près de chez toi, ou invite deux amis à taper le ballon.', action: 'foot' },
  { titre: 'Entourage', icone: '🤝', texte: 'Choisis ta phrase pour refuser une cigarette, et dis-la à voix haute une fois.', action: 'phrases' },
  { titre: 'Famille', icone: '🏡', texte: 'Partage un vrai moment avec un proche, téléphone posé.', action: 'famille' },
  { titre: 'Bilan', icone: '🏆', texte: 'Regarde le chemin parcouru. Tu peux en être fier.', action: 'bilan' },
];

const PHRASES = ['« Non merci, j’ai un match à préparer. »', '« J’arrête, aide-moi à tenir. »', '« Pas pour moi, je garde mon souffle. »', '« Je viens avec toi, mais je prends un café. »', '« Je suis en défi, là. Je ne perds pas. »'];

const MOMENTS = ['Préparer un repas ensemble', 'Faire une balade après dîner', 'Taper le ballon au parc', 'Appeler un parent juste pour prendre des nouvelles', 'Soirée jeu de société, téléphones posés'];

const ACTIONS_ENVIE = [['💧', 'Bois un grand verre d’eau'], ['🚪', 'Change de pièce'], ['🎧', 'Mets un morceau fort'], ['⚽', 'Fais 20 jongles'], ['📞', 'Appelle un proche']];

const ENCOURAGEMENTS = ['Respire. L’envie va passer.', 'Tu as déjà tenu jusqu’ici.', 'Pense à ce qui compte pour toi.', 'Encore un peu, tu gères.', 'La vague redescend.', 'C’est toi qui décides.'];

const BIENFAITS = [
  { h: 1 / 3, quand: '20 minutes', quoi: 'Ta tension et ton rythme cardiaque commencent à redescendre.' },
  { h: 48, quand: '48 heures', quoi: 'Le goût et l’odorat commencent à revenir.' },
  { h: 24 * 14, quand: '2 à 12 semaines', quoi: 'La circulation et le souffle s’améliorent : tu le sens à l’effort.' },
  { h: 24 * 365, quand: '1 an', quoi: 'Le risque de maladie du cœur liée au tabac est nettement réduit.' },
];

const PLAYLISTS = [
  { id: 'reveil', titre: 'Réveil', icone: '🌅', gratuit: true, desc: 'Pour remplacer la première cigarette', notes: [262, 330, 392], q: 'playlist réveil énergie' },
  { id: 'stress', titre: 'Anti-stress', icone: '🌊', gratuit: true, desc: 'Quand la pression monte', notes: [196, 247, 294], q: 'playlist anti stress calme' },
  { id: 'repas', titre: 'Après le repas', icone: '🍽️', gratuit: false, desc: 'Pour passer le cap du café', notes: [220, 277, 330], q: 'playlist chill après repas' },
  { id: 'pause', titre: 'Pause au travail', icone: '💻', gratuit: false, desc: '5 minutes loin de l’écran', notes: [175, 220, 262], q: 'playlist pause concentration' },
];

/* Données fictives, pour la démonstration. */
const EQUIPES = [
  { nom: 'Five des Sans-Filtre', quand: 'Mardi 19 h', ou: '1,2 km', places: 3 },
  { nom: 'Les Poumons d’Or', quand: 'Jeudi 20 h', ou: '2,8 km', places: 1 },
  { nom: 'Tournoi « Nouveau Souffle »', quand: 'Samedi 14 h', ou: '4,5 km', places: 8 },
];
const VICTOIRES = [
  { qui: 'Karim', quoi: '10 jours sans fumer, et j’ai tenu tout le match.', n: 14 },
  { qui: 'Léa', quoi: 'Première soirée sans une seule cigarette.', n: 22 },
  { qui: 'Tom', quoi: 'Ma tirelire a payé le resto avec ma mère.', n: 31 },
];

const TABLEAU = [
  ['Rituel du matin, défi des 7 jours', 'Oui', 'Oui'],
  ['Compteur, économies, bienfaits', 'Oui', 'Oui'],
  ['« J’ai une envie », respiration, 39 89', 'Oui', 'Oui'],
  ['Défis suivants (14 j, 30 j, 3 mois)', 'Non', 'Oui'],
  ['Chat et appel avec un accompagnant', 'Non', SERVICES.accompagnant24h ? '24h/24' : 'Bientôt'],
  ['Séances avec des psychologues', 'Non', SERVICES.psychologues ? '2 / mois' : 'Bientôt'],
  ['Communauté foot locale', 'Consulter', 'Participer'],
  ['Playlists et respirations', 'Quelques-unes', 'Toutes'],
  ['Suivi par un proche', 'Non', 'Oui'],
  ['Bilan personnalisé mensuel', 'Non', 'Oui'],
];
