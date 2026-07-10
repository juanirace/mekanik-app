export const hondaDiagnostic = {
  id: "no-arranca",

  firstQuestion: "q1",

  questions: {
    q1: {
      text: "¿El motor gira cuando presionás el botón de arranque?",
      yes: "q2",
      no: "r1",
    },

    q2: {
      text: "¿Hay chispa en la bujía?",
      yes: "q3",
      no: "r2",
    },

    q3: {
      text: "¿Llega combustible al cilindro?",
      yes: "q4",
      no: "r3",
    },

    q4: {
      text: "¿La compresión está dentro de especificación?",
      yes: "q5",
      no: "r4",
    },

    q5: {
      text: "¿El sincronismo de distribución es correcto?",
      yes: "r5",
      no: "r6",
    },
  },

  results: {
    r1: {
      title: "El motor no gira",
      solution:
        "Revisar batería, fusibles, interruptor de paro, relay de arranque, motor de arranque y conexiones a masa.",
    },

    r2: {
      title: "No hay chispa",
      solution:
        "Controlar bujía, capuchón, bobina, sensor CKP, ECU/CDI, alimentación y continuidad del cableado.",
    },

    r3: {
      title: "No llega combustible",
      solution:
        "Verificar bomba de combustible, filtro, inyector, presión del sistema y alimentación eléctrica de la bomba.",
    },

    r4: {
      title: "Baja compresión",
      solution:
        "Realizar prueba de compresión y leak-down. Revisar válvulas, asiento de válvulas, pistón, aros y cilindro.",
    },

    r5: {
      title: "Probable falla electrónica",
      solution:
        "Realizar diagnóstico con scanner, verificar sensores TPS, MAP, ECT, IAT, CKP y revisar códigos de falla.",
    },

    r6: {
      title: "Distribución fuera de punto",
      solution:
        "Verificar sincronización del árbol de levas, cadena de distribución, tensor y marcas de puesta a punto.",
    },
  },
};