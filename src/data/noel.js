export const NOEL_PLANITY = 'https://www.planity.com/mey-beauty-91170-viry-chatillon-v8i';

export const RITUELS = [
  {
    num: '01',
    video: '/videos prestations/soin du visage.mp4',
    img: '/soin visage.JPG',
    name: 'Jeunesse & Éclat',
    items: [
      { label: 'Soin visage anti-âge Pro Lift', gift: false },
      { label: 'Crème visage LPG à emporter', gift: true },
    ],
    duration: '1h30',
    price: 185,
  },
  {
    num: '02',
    video: '/eclat de noel.mp4',
    img: '/soins visage (1).JPG',
    name: 'Éclat de Noël',
    items: [
      { label: 'Soin visage Hydratation Profonde', gift: false },
      { label: 'Crème visage riche réhydratante à emporter', gift: true },
    ],
    duration: null,
    price: 120,
  },
  {
    num: '03',
    video: '/videos prestations/Drainage lymphatique.mp4',
    img: '/soin minceur (1).jpg',
    name: 'Silhouette & Légèreté',
    items: [
      { label: 'Drainage intense', gift: false },
      { label: 'Pressothérapie', gift: false },
      { label: 'Coffret duo anti-cellulite à emporter', gift: true },
    ],
    duration: '1h30',
    price: 115,
  },
  {
    num: '04',
    video: '/douceur hiver.mp4',
    img: '/soin spa.JPG',
    name: "Douceur d'Hiver",
    items: [
      { label: 'Soin visage cocooning (60 min)', gift: false },
      { label: 'Massage relaxant (20 min)', gift: false },
      { label: 'Bougie parfumée (moyenne) à emporter', gift: true },
    ],
    duration: '1h',
    price: 100,
  },
  {
    num: '05',
    video: '/soin du dos.mp4',
    img: '/massage-corps.JPG',
    name: 'Dos & Détente',
    items: [
      { label: 'Soin purifiant du dos', gift: false },
      { label: 'Massage relaxant du dos', gift: false },
      { label: 'Pressothérapie', gift: false },
      { label: 'Bougie parfumée (moyenne) à emporter', gift: true },
    ],
    duration: '1h30',
    price: 95,
  },
];

export const NOEL_HASH = '/rituels-de-noel';
export const NOEL_PATH = '/rituels-de-noel';
export const SANTA_IMG = '/pere-noel.png';
export const NOEL_ACTIVE = new Date() < new Date('2027-02-01T00:00:00');
