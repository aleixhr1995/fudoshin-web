import { Texto } from '../i18n/texto';

export interface EventoAniversario {
  titulo: Texto;
  fecha: string | null; // 'AAAA-MM-DD'
  detalle: Texto;
}

export interface Aniversario {
  apertura: number;
  actual: number;
  sello: Texto;
  lineaHero: Texto;
  tituloFranja: Texto;
  textoFranja: Texto;
  eventos: EventoAniversario[];
}

export const ANIVERSARIO: Aniversario = {
  apertura: 2016,
  actual: 2026, // 10 años
  sello: { es: '10 años', ca: '10 anys' },
  lineaHero: {
    es: 'Diez años formando buenas personas a través del karate.',
    ca: 'Deu anys formant bones persones a través del karate.',
  },
  tituloFranja: { es: 'Diez años de dojo', ca: 'Deu anys de dojo' },
  textoFranja: {
    es: 'En 2026 celebramos diez años desde la apertura del dojo. Gracias a todas las familias y alumnos que habéis pasado por el tatami.',
    ca: "El 2026 celebrem deu anys de l'obertura del dojo. Gràcies a totes les famílies i alumnes que heu passat pel tatami.",
  },
  eventos: [
    {
      titulo: { es: 'Jornada de puertas abiertas de aniversario', ca: "Jornada de portes obertes d'aniversari" }, // TODO: confirmar
      fecha: null, // TODO: confirmar
      detalle: { es: 'Fecha y actividades por confirmar.', ca: 'Data i activitats per confirmar.' }, // TODO: confirmar
    },
  ],
};