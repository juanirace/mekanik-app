import { hondaDiagnostic } from "../../diagnostic/honda";

export const CRF450R = {
  brand: "Honda",

  model: "CRF450R",

  years: [
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
    "2025",
    "2026",
  ],

  engine: {
    displacement: "449 cc",

    cylinders: 1,

    cooling: "Líquida",

    starter: "Eléctrico",

    fuelSystem: "PGM-FI",

    transmission: "5 velocidades",
  },

  maintenance: {
    engineOil: "Cada 10 horas",

    oilFilter: "Cada 20 horas",

    piston: "45 horas",

    valves: "15 horas",

    connectingRod: "90 horas",
  },

  capacities: {
    engineOil: "1.15 L",

    coolingSystem: "0.95 L",

    fuelTank: "6.3 L",
  },

  valveClearance: {
    intake: "0.16 ± 0.03 mm",

    exhaust: "0.30 ± 0.03 mm",
  },

  diagnostics: {
    noArranca: hondaDiagnostic,
  },
};