export interface Indicateur {
  id: number;
  nom: string;
  valeur: number;
  objectif: number;
  axe: string;
  ponderation: number;
  unite: string;
  tendance: 'croissant' | 'decroissant' | 'stable';
  dateMAJ: string;
}

export interface AxePolitique {
  nom: string;
  couleur: string;
  objectifs: number;
  realise: number;
  indicateurs: number;
}

export const axesPolitiques: AxePolitique[] = [
  {
    nom: "Développement Économique",
    couleur: "#002D62",
    objectifs: 52,
    realise: 38,
    indicateurs: 48
  },
  {
    nom: "Transition Écologique",
    couleur: "#00AEEF",
    objectifs: 45,
    realise: 42,
    indicateurs: 47
  },
  {
    nom: "Cohésion Sociale",
    couleur: "#4CAF50",
    objectifs: 38,
    realise: 31,
    indicateurs: 46
  },
  {
    nom: "Aménagement du Territoire",
    couleur: "#FF6F00",
    objectifs: 41,
    realise: 35,
    indicateurs: 44
  },
  {
    nom: "Services Publics",
    couleur: "#9C27B0",
    objectifs: 47,
    realise: 44,
    indicateurs: 49
  },
  {
    nom: "Innovation Numérique",
    couleur: "#E91E63",
    objectifs: 36,
    realise: 29,
    indicateurs: 46
  }
];

export const indicateursData: Indicateur[] = [
  // Développement Économique
  { id: 1, nom: "Taux de création d'entreprises", valeur: 12.5, objectif: 15, axe: "Développement Économique", ponderation: 0.8, unite: "%", tendance: "croissant", dateMAJ: "2024-10-25" },
  { id: 2, nom: "Nombre d'emplois créés", valeur: 1250, objectif: 1500, axe: "Développement Économique", ponderation: 0.9, unite: "unités", tendance: "croissant", dateMAJ: "2024-10-24" },
  { id: 3, nom: "Investissements privés", valeur: 8.2, objectif: 10, axe: "Développement Économique", ponderation: 0.7, unite: "M€", tendance: "stable", dateMAJ: "2024-10-23" },
  
  // Transition Écologique
  { id: 4, nom: "Réduction émissions CO2", valeur: 18, objectif: 25, axe: "Transition Écologique", ponderation: 0.95, unite: "%", tendance: "croissant", dateMAJ: "2024-10-25" },
  { id: 5, nom: "Part énergies renouvelables", valeur: 32, objectif: 40, axe: "Transition Écologique", ponderation: 0.85, unite: "%", tendance: "croissant", dateMAJ: "2024-10-24" },
  { id: 6, nom: "Taux de recyclage", valeur: 67, objectif: 75, axe: "Transition Écologique", ponderation: 0.6, unite: "%", tendance: "croissant", dateMAJ: "2024-10-25" },
  
  // Cohésion Sociale
  { id: 7, nom: "Taux d'accès aux services", valeur: 82, objectif: 90, axe: "Cohésion Sociale", ponderation: 0.8, unite: "%", tendance: "croissant", dateMAJ: "2024-10-24" },
  { id: 8, nom: "Logements sociaux créés", valeur: 145, objectif: 200, axe: "Cohésion Sociale", ponderation: 0.9, unite: "unités", tendance: "stable", dateMAJ: "2024-10-23" },
  { id: 9, nom: "Taux de réussite scolaire", valeur: 78, objectif: 85, axe: "Cohésion Sociale", ponderation: 0.85, unite: "%", tendance: "croissant", dateMAJ: "2024-10-25" },
  
  // Aménagement du Territoire
  { id: 10, nom: "Km de pistes cyclables", valeur: 47, objectif: 60, axe: "Aménagement du Territoire", ponderation: 0.7, unite: "km", tendance: "croissant", dateMAJ: "2024-10-24" },
  { id: 11, nom: "Espaces verts par habitant", valeur: 12.3, objectif: 15, axe: "Aménagement du Territoire", ponderation: 0.75, unite: "m²/hab", tendance: "stable", dateMAJ: "2024-10-23" },
  { id: 12, nom: "Rénovations urbaines", valeur: 23, objectif: 30, axe: "Aménagement du Territoire", ponderation: 0.8, unite: "projets", tendance: "croissant", dateMAJ: "2024-10-25" },
  
  // Services Publics
  { id: 13, nom: "Satisfaction usagers", valeur: 7.8, objectif: 8.5, axe: "Services Publics", ponderation: 0.9, unite: "/10", tendance: "croissant", dateMAJ: "2024-10-25" },
  { id: 14, nom: "Délai traitement dossiers", valeur: 12, objectif: 10, axe: "Services Publics", ponderation: 0.85, unite: "jours", tendance: "decroissant", dateMAJ: "2024-10-24" },
  { id: 15, nom: "Taux dématérialisation", valeur: 73, objectif: 85, axe: "Services Publics", ponderation: 0.7, unite: "%", tendance: "croissant", dateMAJ: "2024-10-23" },
  
  // Innovation Numérique
  { id: 16, nom: "Couverture fibre optique", valeur: 89, objectif: 95, axe: "Innovation Numérique", ponderation: 0.9, unite: "%", tendance: "croissant", dateMAJ: "2024-10-25" },
  { id: 17, nom: "Services numériques", valeur: 42, objectif: 50, axe: "Innovation Numérique", ponderation: 0.8, unite: "services", tendance: "croissant", dateMAJ: "2024-10-24" },
  { id: 18, nom: "Formations numériques", valeur: 156, objectif: 200, axe: "Innovation Numérique", ponderation: 0.75, unite: "formations", tendance: "stable", dateMAJ: "2024-10-23" }
];

export const performanceGlobale = {
  scoreGlobal: 73.5,
  objectifGlobal: 80,
  tendance: "croissant" as const,
  evolution: [
    { mois: "Jan", score: 68.2 },
    { mois: "Fév", score: 69.1 },
    { mois: "Mar", score: 70.3 },
    { mois: "Avr", score: 71.8 },
    { mois: "Mai", score: 72.4 },
    { mois: "Jun", score: 73.5 }
  ]
};

export const rapportsDSP = [
  {
    id: 1,
    service: "Transport Public",
    taux: 87.5,
    objectif: 90,
    statut: "En cours"
  },
  {
    id: 2,
    service: "Gestion des Déchets",
    taux: 92.3,
    objectif: 90,
    statut: "Validé"
  },
  {
    id: 3,
    service: "Distribution d'Eau",
    taux: 95.1,
    objectif: 95,
    statut: "Validé"
  },
  {
    id: 4,
    service: "Éclairage Public",
    taux: 78.6,
    objectif: 85,
    statut: "À améliorer"
  }
];
