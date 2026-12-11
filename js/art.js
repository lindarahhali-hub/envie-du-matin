/* Photos (Unsplash, licence gratuite) et icônes de l'application. */
const ART = (() => {
  const photo = (id, alt, largeur = 900) =>
    `<img class="photo" src="https://images.unsplash.com/photo-${id}?w=${largeur}&q=75&auto=format&fit=crop" alt="${alt}">`;
  return {
    smoker: photo('1556575082-d2fe8144347d', 'Un homme qui fume dans la pénombre, entouré de fumée'),
    athlete: photo('1744060204728-f68e434a3edf', 'Un coureur en plein sprint sur une piste, sous un soleil doré'),
    pitch: photo('1613125479732-14543c793349', 'Deux joueurs de football en pleine course sur un terrain'),
    music: photo('1605890822326-ab63270c7189', 'Un homme qui écoute de la musique avec un casque'),
    family: photo('1758962036781-c0dc907aea7b', 'Des parents qui se promènent en tenant la main de leur enfant'),
    sunrise: photo('1623433969778-b43223786147', 'Un verre d’eau sur une table, dans la lumière'),
    mountain: photo('1635268008988-fdadee56a2f0', 'Des montagnes éclairées par le soleil du matin'),
  };
})();

const TRACES = {
  soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19"/>',
  souffle: '<path d="M3 8h11a3 3 0 10-3-3M3 12h15a3 3 0 11-3 3M3 16h7"/>',
  ballon: '<circle cx="12" cy="12" r="9"/><path d="M12 8l4 3-1.500 4.500h-5L8 11zM12 8V3M16 11l4.500-1.500M14.500 15.500L17 19.500M9.500 15.500L7 19.500M8 11L3.500 9.500"/>',
  casque: '<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
  famille: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M15.500 14.500c3.500-.500 5.500 1.500 5.500 5"/>',
  cible: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  fusee: '<path d="M12 15l-3-3c2-6 6-9 11-9 0 5-3 9-9 11zM9 12H5l3-4h3M12 15v4l4-3v-3M6 16c-2 1-2 4-2 4s3 0 4-2"/>',
  tirelire: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  maison: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  personne: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.500-7 8-7s8 2 8 7"/>',
  loupe: '<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>',
};
const icone = (nom) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRACES[nom]}</svg>`;
