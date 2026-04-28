import prado from "@/assets/car-prado.jpg";
import mercedesC from "@/assets/car-mercedes-c.jpg";
import tucson from "@/assets/car-tucson.jpg";
import corolla from "@/assets/car-corolla.jpg";
import rangeRover from "@/assets/car-range-rover.jpg";
import accent from "@/assets/car-accent.jpg";
import sportage from "@/assets/car-sportage.jpg";
import bmwX5 from "@/assets/car-bmw-x5.jpg";
import qashqai from "@/assets/car-qashqai.jpg";
import hilux from "@/assets/car-hilux.jpg";
import audiA6 from "@/assets/car-audi-a6.jpg";

export type CarType = "vente" | "location";
export type Fuel = "essence" | "diesel" | "hybride";
export type Transmission = "automatique" | "manuelle";

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;        // FCFA pour vente, prix/jour pour location
  type: CarType;
  fuel: Fuel;
  transmission: Transmission;
  mileage: number;
  condition: "Neuf" | "Occasion";
  available: boolean;
  isNew?: boolean;
  isPromo?: boolean;
  description: string;
  images: string[];
}

export const cars: Car[] = [
  {
    id: "prado-2022",
    brand: "Toyota",
    model: "Land Cruiser Prado",
    year: 2022,
    price: 38000000,
    type: "vente",
    fuel: "diesel",
    transmission: "automatique",
    mileage: 45000,
    condition: "Occasion",
    available: true,
    isPromo: true,
    description: "SUV robuste et fiable, idéal pour les routes sénégalaises. Entretien à jour, état impeccable.",
    images: [prado],
  },
  {
    id: "mercedes-c-2021",
    brand: "Mercedes",
    model: "Classe C 220d",
    year: 2021,
    price: 28500000,
    type: "vente",
    fuel: "diesel",
    transmission: "automatique",
    mileage: 62000,
    condition: "Occasion",
    available: true,
    description: "Berline haut de gamme, finitions premium, intérieur cuir, GPS, caméra de recul.",
    images: [mercedesC],
  },
  {
    id: "tucson-2023",
    brand: "Hyundai",
    model: "Tucson",
    year: 2023,
    price: 22000000,
    type: "vente",
    fuel: "essence",
    transmission: "automatique",
    mileage: 18000,
    condition: "Neuf",
    available: true,
    isNew: true,
    description: "SUV moderne, presque neuf, garantie constructeur active. Très économique.",
    images: [tucson],
  },
  {
    id: "corolla-2020",
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    price: 12500000,
    type: "vente",
    fuel: "essence",
    transmission: "manuelle",
    mileage: 78000,
    condition: "Occasion",
    available: true,
    description: "Berline économique, faible consommation, parfaite pour la ville et les longs trajets.",
    images: [corolla],
  },
  {
    id: "range-rover-2022",
    brand: "Land Rover",
    model: "Range Rover Sport",
    year: 2022,
    price: 65000000,
    type: "vente",
    fuel: "diesel",
    transmission: "automatique",
    mileage: 32000,
    condition: "Occasion",
    available: true,
    isPromo: true,
    description: "Le luxe à l'état pur. Toit ouvrant, sièges chauffants, son Meridian.",
    images: [rangeRover],
  },
  {
    id: "accent-2021",
    brand: "Hyundai",
    model: "Accent",
    year: 2021,
    price: 9500000,
    type: "vente",
    fuel: "essence",
    transmission: "manuelle",
    mileage: 55000,
    condition: "Occasion",
    available: false,
    description: "Citadine fiable et économique. Idéale premier achat.",
    images: [accent],
  },
  {
    id: "sportage-loc",
    brand: "Kia",
    model: "Sportage",
    year: 2022,
    price: 45000,
    type: "location",
    fuel: "essence",
    transmission: "automatique",
    mileage: 28000,
    condition: "Occasion",
    available: true,
    description: "SUV confortable disponible à la location. Idéal week-end ou business.",
    images: [sportage],
  },
  {
    id: "bmw-x5-loc",
    brand: "BMW",
    model: "X5 xDrive",
    year: 2021,
    price: 95000,
    type: "location",
    fuel: "diesel",
    transmission: "automatique",
    mileage: 41000,
    condition: "Occasion",
    available: true,
    isNew: true,
    description: "Location premium. Parfait pour cérémonies, mariages, événements VIP.",
    images: [bmwX5],
  },
  {
    id: "qashqai-loc",
    brand: "Nissan",
    model: "Qashqai",
    year: 2020,
    price: 35000,
    type: "location",
    fuel: "essence",
    transmission: "automatique",
    mileage: 67000,
    condition: "Occasion",
    available: true,
    description: "SUV polyvalent, climatisation puissante, idéal long séjour.",
    images: [qashqai],
  },
  {
    id: "hilux-2022",
    brand: "Toyota",
    model: "Hilux Double Cabine",
    year: 2022,
    price: 32000000,
    type: "vente",
    fuel: "diesel",
    transmission: "manuelle",
    mileage: 38000,
    condition: "Occasion",
    available: true,
    description: "Pick-up légendaire, 4x4, parfait pour chantiers et terrains difficiles.",
    images: [hilux],
  },
  {
    id: "corolla-loc",
    brand: "Toyota",
    model: "Corolla",
    year: 2021,
    price: 25000,
    type: "location",
    fuel: "essence",
    transmission: "automatique",
    mileage: 50000,
    condition: "Occasion",
    available: true,
    description: "Berline économique en location. Parfaite déplacements professionnels.",
    images: [corolla],
  },
  {
    id: "audi-a6-2022",
    brand: "Audi",
    model: "A6 45 TFSI",
    year: 2022,
    price: 35000000,
    type: "vente",
    fuel: "essence",
    transmission: "automatique",
    mileage: 25000,
    condition: "Occasion",
    available: true,
    isNew: true,
    description: "Berline executive, technologies dernière génération, intérieur cuir Nappa.",
    images: [audiA6],
  },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
