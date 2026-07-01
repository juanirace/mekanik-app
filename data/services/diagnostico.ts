export function obtenerDiagnostico(
  falla: string,
  marca: string,
  modelo: string,
  anio: string
) {
  switch (falla) {
    case "no_arranca":
      return {
        titulo: "No arranca",

        posiblesCausas: [
          "Batería descargada",
          "Fusible principal",
          "Interruptor de paro",
          "Sensor CKP",
          "Bobina",
          "ECU",
        ],

        revisar:
          "Comenzar revisando tensión de batería, chispa y alimentación de combustible.",

        dificultad: "Media",

        tiempo: "30 minutos",

        herramientas: [
          "Multímetro",
          "Probador de chispa",
          "Llave de bujía",
        ],
      };

    case "sin_chispa":
      return {
        titulo: "No tiene chispa",

        posiblesCausas: [
          "Bobina",
          "Bujía",
          "CDI / ECU",
          "Sensor CKP",
        ],

        revisar:
          "Controlar primero si existe alimentación de la bobina.",

        dificultad: "Media",

        tiempo: "20 minutos",

        herramientas: [
          "Multímetro",
          "Probador de chispa",
        ],
      };

    default:
      return {
        titulo: "Sin información",

        posiblesCausas: [],

        revisar: "",

        dificultad: "",

        tiempo: "",

        herramientas: [],
      };
  }
}