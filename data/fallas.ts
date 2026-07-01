export const fallas = {
  Honda: {
    CRF450R: {
      "2023": {
        "No arranca": {
          dificultad: "Media",
          tiempo: "20 minutos",
          herramientas: [
            "Multímetro",
            "Lámpara de prueba"
          ],
          causas: [
            "Batería descargada",
            "Fusible principal",
            "Relé principal",
            "Sensor CKP",
            "Bobina",
            "ECU"
          ]
        },

        "No tiene chispa": {
          dificultad: "Media",
          tiempo: "15 minutos",
          herramientas: [
            "Multímetro"
          ],
          causas: [
            "Bujía",
            "Bobina",
            "Sensor CKP",
            "Cableado",
            "ECU"
          ]
        },

        "Se calienta": {
          dificultad: "Baja",
          tiempo: "25 minutos",
          herramientas: [
            "Linterna"
          ],
          causas: [
            "Radiador",
            "Bomba de agua",
            "Termostato",
            "Falta refrigerante"
          ]
        }
      }
    }
  }
};