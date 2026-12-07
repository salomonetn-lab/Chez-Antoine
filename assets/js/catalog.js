const imagesParModele = {
  "iphone-7": "assets/images/models/classiques/iphone-7.jpg",
  "iphone-8": "assets/images/models/classiques/iphone-8.jpg",
  "iphone-x": "assets/images/models/classiques/iphone-x.jpg",
  "iphone-xr": "assets/images/models/classiques/iphone-xr.jpg",
  "iphone-xs": "assets/images/models/classiques/iphone-xs.jpg",
  "iphone-11": "assets/images/models/series-11-14/iphone-11.jpg",
  "iphone-11-pro": "assets/images/models/series-11-14/iphone-11-pro.jpg",
  "iphone-11-pro-max": "assets/images/models/series-11-14/iphone-11-pro-max.jpg",
  "iphone-12": "assets/images/models/series-11-14/iphone-12.jpg",
  "iphone-12-pro": "assets/images/models/series-11-14/iphone-12-pro.jpg",
  "iphone-12-pro-max": "assets/images/models/series-11-14/iphone-12-pro-max.jpg",
  "iphone-13": "assets/images/models/series-11-14/iphone-13.jpg",
  "iphone-13-pro": "assets/images/models/series-11-14/iphone-13-pro.jpg",
  "iphone-13-pro-max": "assets/images/models/series-11-14/iphone-13-pro-max.jpg",
  "iphone-14": "assets/images/models/series-11-14/iphone-14.jpg",
  "iphone-14-pro": "assets/images/models/series-11-14/iphone-14-pro.jpg",
  "iphone-14-pro-max": "assets/images/models/series-11-14/iphone-14-pro-max.jpg",
  "iphone-15": "assets/images/models/series-15-16/iphone-15.jpg",
  "iphone-15-pro": "assets/images/models/series-15-16/iphone-15-pro.jpg",
  "iphone-15-pro-max": "assets/images/models/series-15-16/iphone-15-pro-max.jpg",
  "iphone-16": "assets/images/models/series-15-16/iphone-16.png",
  "iphone-16-pro": "assets/images/models/series-15-16/iphone-16-pro.jpg",
  "iphone-16-pro-max": "assets/images/models/series-15-16/iphone-16-pro-max.jpg",
  "iphone-17": "assets/images/models/series-17-18/iphone-17.jpg",
  "iphone-17-pro": "assets/images/models/series-17-18/iphone-17-pro.jpg",
  "iphone-17-pro-max": "assets/images/models/series-17-18/iphone-17-pro-max.jpg",
  "iphone-18-pro": "assets/images/models/series-17-18/iphone-18-pro.jpg",
  "iphone-18-pro-max": "assets/images/models/series-17-18/iphone-18-pro-max.jpg",
};

function creerModele(id, nom, categorie, stockage, badge) {
  return {
    id,
    nom,
    categorie,
    stockage,
    etat: "Neuf scellé / Quasi-neuf vérifié",
    badge,
    image: imagesParModele[id],
    texteWhatsApp: `Bonjour Chez Antonio, je souhaite connaître la disponibilité et le prix du ${nom}.`,
  };
}

const catalogProducts = [
  creerModele("iphone-7", "iPhone 7", "classiques", "32 Go / 128 Go / 256 Go", "Classique"),
  creerModele("iphone-8", "iPhone 8", "classiques", "64 Go / 128 Go / 256 Go", "Classique"),
  creerModele("iphone-x", "iPhone X", "classiques", "64 Go / 256 Go", "Classique"),
  creerModele("iphone-xr", "iPhone XR", "classiques", "64 Go / 128 Go / 256 Go", "Classique"),
  creerModele("iphone-xs", "iPhone XS", "classiques", "64 Go / 256 Go / 512 Go", "Classique"),

  creerModele("iphone-11", "iPhone 11", "series-11-14", "64 Go / 128 Go / 256 Go", "Disponible"),
  creerModele("iphone-11-pro", "iPhone 11 Pro", "series-11-14", "64 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-11-pro-max", "iPhone 11 Pro Max", "series-11-14", "64 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-12", "iPhone 12", "series-11-14", "64 Go / 128 Go / 256 Go", "Disponible"),
  creerModele("iphone-12-pro", "iPhone 12 Pro", "series-11-14", "128 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-12-pro-max", "iPhone 12 Pro Max", "series-11-14", "128 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-13", "iPhone 13", "series-11-14", "128 Go / 256 Go / 512 Go", "Best-seller"),
  creerModele("iphone-13-pro", "iPhone 13 Pro", "series-11-14", "128 Go / 256 Go / 512 Go / 1 To", "Disponible"),
  creerModele("iphone-13-pro-max", "iPhone 13 Pro Max", "series-11-14", "128 Go / 256 Go / 512 Go / 1 To", "Disponible"),
  creerModele("iphone-14", "iPhone 14", "series-11-14", "128 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-14-pro", "iPhone 14 Pro", "series-11-14", "128 Go / 256 Go / 512 Go / 1 To", "Disponible"),
  creerModele("iphone-14-pro-max", "iPhone 14 Pro Max", "series-11-14", "128 Go / 256 Go / 512 Go / 1 To", "Disponible"),

  creerModele("iphone-15", "iPhone 15", "series-15-16", "128 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-15-pro", "iPhone 15 Pro", "series-15-16", "128 Go / 256 Go / 512 Go / 1 To", "Disponible"),
  creerModele("iphone-15-pro-max", "iPhone 15 Pro Max", "series-15-16", "256 Go / 512 Go / 1 To", "Best-seller"),
  creerModele("iphone-16", "iPhone 16", "series-15-16", "128 Go / 256 Go / 512 Go", "Disponible"),
  creerModele("iphone-16-pro", "iPhone 16 Pro", "series-15-16", "128 Go / 256 Go / 512 Go / 1 To", "Disponible"),
  creerModele("iphone-16-pro-max", "iPhone 16 Pro Max", "series-15-16", "256 Go / 512 Go / 1 To", "Best-seller"),

  creerModele("iphone-17", "iPhone 17", "series-17-18", "À confirmer selon disponibilité", "Nouveau"),
  creerModele("iphone-17-pro", "iPhone 17 Pro", "series-17-18", "À confirmer selon disponibilité", "Nouveau"),
  creerModele("iphone-17-pro-max", "iPhone 17 Pro Max", "series-17-18", "À confirmer selon disponibilité", "Nouveau"),
  creerModele("iphone-18-pro", "iPhone 18 Pro", "series-17-18", "À confirmer selon disponibilité", "À confirmer"),
  creerModele("iphone-18-pro-max", "iPhone 18 Pro Max", "series-17-18", "À confirmer selon disponibilité", "À confirmer"),
];

function creerVisuelModele(id, titre) {
  return {
    id,
    titre,
    src: imagesParModele[id],
    alt: titre,
  };
}

const photosModeles = [
  creerVisuelModele("iphone-7", "iPhone 7 — Le grand classique"),
  creerVisuelModele("iphone-8", "iPhone 8 — L’élégance classique"),
  creerVisuelModele("iphone-x", "iPhone X — Le design iconique"),
  creerVisuelModele("iphone-xr", "iPhone XR — Couleurs et polyvalence"),
  creerVisuelModele("iphone-xs", "iPhone XS — Élégance au quotidien"),
  creerVisuelModele("iphone-11", "iPhone 11 — La série polyvalente"),
  creerVisuelModele("iphone-11-pro", "iPhone 11 Pro — Le format Pro"),
  creerVisuelModele("iphone-11-pro-max", "iPhone 11 Pro Max — Grand écran"),
  creerVisuelModele("iphone-12", "iPhone 12 — Design bord plat"),
  creerVisuelModele("iphone-12-pro", "iPhone 12 Pro — Finition élégante"),
  creerVisuelModele("iphone-12-pro-max", "iPhone 12 Pro Max — Grand format Pro"),
  creerVisuelModele("iphone-13", "iPhone 13 — Une valeur sûre"),
  creerVisuelModele("iphone-13-pro", "iPhone 13 Pro — La gamme Pro"),
  creerVisuelModele("iphone-13-pro-max", "iPhone 13 Pro Max — Grand format"),
  creerVisuelModele("iphone-14-pro", "iPhone 14 Pro — Puissance et élégance"),
  creerVisuelModele("iphone-14-pro-max", "iPhone 14 Pro Max — Le grand format Pro"),
  creerVisuelModele("iphone-15", "iPhone 15 — Design et performance"),
  creerVisuelModele("iphone-15-pro", "iPhone 15 Pro — Finition premium"),
  creerVisuelModele("iphone-15-pro-max", "iPhone 15 Pro Max — Grand écran premium"),
  creerVisuelModele("iphone-16", "iPhone 16 — La nouvelle génération"),
  creerVisuelModele("iphone-16-pro", "iPhone 16 Pro — Performance Pro"),
  creerVisuelModele("iphone-16-pro-max", "iPhone 16 Pro Max — Format grand écran"),
  creerVisuelModele("iphone-17", "iPhone 17 — À découvrir chez Antonio"),
  creerVisuelModele("iphone-17-pro", "iPhone 17 Pro — La gamme Pro"),
  creerVisuelModele("iphone-17-pro-max", "iPhone 17 Pro Max — Grand format Pro"),
  creerVisuelModele("iphone-18-pro", "iPhone 18 Pro — Modèle à confirmer"),
  creerVisuelModele("iphone-18-pro-max", "iPhone 18 Pro Max — Modèle à confirmer"),
];

const photoArrivage = {
  id: "iphone-stock-09",
  titre: "Les modèles en boutique — À découvrir",
  src: "assets/images/gallery/iphone-stock-09.jpg",
  alt: "Modèles d’iPhone emballés en boutique",
};

const siteData = {
  phoneNumbers: {
    id: "primary",
    label: "01 97 80 24 23",
    tel: "+2290197802423",
  },
  entreprise: {
    nom: "Chez Antonio — iPhone Store",
    sousTitre: "Qualité • Performance • Élégance",
    localisations:
      "Chez Antonio • Gbégamey (près du marché) • Étoile Rouge (à côté du carrefour)",
  },
  heroSlides: [
    {
      id: "promo-affiche",
      titre: "Chez Antonio — Qualité, performance et élégance",
      src: "assets/images/hero/promo-affiche.jpg",
      alt: "Affiche promotionnelle Chez Antonio",
    },
    ...photosModeles.map((photo) => ({ ...photo })),
    { ...photoArrivage },
  ],
  services: [
    {
      id: "originalite",
      titre: "iPhone 100 % originaux",
      description: "Des appareils iPhone authentiques, selon les disponibilités en boutique.",
      image: "assets/images/models/series-15-16/iphone-15-pro.jpg",
    },
    {
      id: "verification-garantie",
      titre: "Testés, vérifiés et garantis",
      description: "Les appareils sont contrôlés, avec une garantie assurée.",
      image: "assets/images/models/series-17-18/iphone-17-pro-max.jpg",
    },
    {
      id: "livraison-paiement",
      titre: "Livraison et paiement à la livraison",
      description: "Profitez d’une livraison rapide et d’un service client à l’écoute.",
      image: "assets/images/hero/promo-affiche.jpg",
    },
  ],
  offerings: catalogProducts.map((product) => ({
    ...product,
    typeVisuel: product.image.toLowerCase().endsWith(".svg")
      ? "illustration"
      : "photo",
  })),
  galleryPhotos: [
    ...photosModeles.map((photo) => ({ ...photo })),
    { ...photoArrivage },
  ],
  videos: [
    {
      id: "demo-boutique-01",
      titre: "Présentation de la boutique 1",
      categorie: "boutique",
      duree: "00:05",
      src: "assets/videos/demo-boutique-01.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
    {
      id: "demo-boutique-02",
      titre: "Présentation de la boutique 2",
      categorie: "boutique",
      duree: "00:04",
      src: "assets/videos/demo-boutique-02.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
    {
      id: "demo-boutique-03",
      titre: "Présentation de la boutique 3",
      categorie: "boutique",
      duree: "00:42",
      src: "assets/videos/demo-boutique-03.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
    {
      id: "demo-boutique-04",
      titre: "Présentation de la boutique 4",
      categorie: "boutique",
      duree: "00:10",
      src: "assets/videos/demo-boutique-04.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
    {
      id: "demo-boutique-05",
      titre: "Présentation de la boutique 5",
      categorie: "boutique",
      duree: "00:11",
      src: "assets/videos/demo-boutique-05.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
    {
      id: "demo-boutique-06",
      titre: "Présentation de la boutique 6",
      categorie: "boutique",
      duree: "00:15",
      src: "assets/videos/demo-boutique-06.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
    {
      id: "demo-boutique-07",
      titre: "Présentation de la boutique 7",
      categorie: "boutique",
      duree: "00:10",
      src: "assets/videos/demo-boutique-07.mp4",
      poster: "assets/images/hero/promo-affiche.jpg",
    },
  ],
  testimonials: [
    {
      id: "iphone-verifie",
      label: "iPhone vérifié",
      citation: "Chaque iPhone est testé et vérifié avant de vous être proposé.",
    },
    {
      id: "livraison-rapide",
      label: "Livraison rapide",
      citation: "Livraison rapide à Cotonou et Calavi, selon votre disponibilité.",
    },
    {
      id: "accueil-boutique",
      label: "Accueil en boutique",
      citation: "Accueil et conseils en boutique à Gbégamey et à Étoile Rouge.",
    },
    {
      id: "echanges-whatsapp",
      label: "Échanges WhatsApp",
      citation: "Échangez simplement sur WhatsApp pour choisir votre modèle.",
    },
    {
      id: "livraison-benin",
      label: "Partout au Bénin",
      citation: "Livraison possible à Cotonou, Calavi et partout au Bénin.",
    },
  ],
};
