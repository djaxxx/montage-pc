// Ajouter uniquement des avis clients reels (avec leur accord) avec verified: true.
// Format attendu :
// {
//     name: "Prenom I.",
//     date: "JJ/MM/AAAA",
//     rating: 5,
//     text: "Retour client exact.",
//     setup: "Type de montage ou prestation",
//     verified: true
// }
const reviews = [];

if (typeof module !== 'undefined') module.exports = reviews;
