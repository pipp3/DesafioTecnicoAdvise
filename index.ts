import axios from "axios";
import 'dotenv/config'
import type { ApiResponse } from "./types";

//Esta funcion permite recibir las fechas de inicio y fin de la API para que sean usadas como limites y
//retorna un array de stings que seran la lista de fechas
const completarFechasFaltantes = (
  fechaInicio: string,
  fechaFin: string,
): string[] => {
  const fechasCompletas: string[] = [];
  // Se normaliza a medianoche UTC para evitar desfases por zona horaria local
  const fechaActual = new Date(fechaInicio + "T00:00:00Z");
  const fechaLimite = new Date(fechaFin + "T00:00:00Z");

  // Recorremos mes a mes hasta alcanzar la fecha limite (inclusive).
  while (fechaActual <= fechaLimite) {
    // Convertimos la fecha al formato YYYY-MM-DD esperado por el arreglo final.
    const anio = fechaActual.getUTCFullYear();
    const mes = String(fechaActual.getUTCMonth() + 1).padStart(2, "0");
    const dia = String(fechaActual.getUTCDate()).padStart(2, "0");
    fechasCompletas.push(`${anio}-${mes}-${dia}`);
    // Avanzamos exactamente un mes en UTC para mantener consistencia en el calculo.
    fechaActual.setUTCMonth(fechaActual.getUTCMonth() + 1);
  }

  return fechasCompletas;
};
//Llamamos a la API usando axios, especificando el tipo de respuesta esperada con ApiResponse
const { data } = await axios.get<ApiResponse>(
  process.env.API_URL!,
  {
    headers: {
      Accept: "application/json",
    },
  },
);
//Se genera el rango completo de fechas MENSUALES entre los dos limites recibidos de la API,
// usando la funcion completarFechasFaltantes
const fechasCompletas = completarFechasFaltantes(
  data.fechaCreacion,
  data.fechaFin,
);

//Compara el rango completo de fechas con las fechas recibidas de la API para identificar cuales faltan,
// util por si se quisiera saber exactamente que se inserto
//const fechasFaltantes=fechasCompletas.filter(fecha=>!data.fechas.includes(fecha));

console.log("Fechas recibidas:");
console.dir(data.fechas, { maxArrayLength: null }); // Agregado para mostrar las fechas recibidas de la API

//console.log('Fechas faltantes:', fechasFaltantes); //Agregado para mostrar las fechas faltantes que se insertarán

console.log("Fechas completas:");
console.dir(fechasCompletas, { maxArrayLength: null }); // Lista de las fechas completas, incluyendo las faltantes que se insertaron
