import { Texto } from '../i18n/texto';

export type Disciplina = 'karate' | 'kobudo' | 'aikido' | 'defensa' | 'boxeo' | 'adolescentes';

export interface Clase {
  id: string;
  disciplina: Disciplina;
  nombre: Texto;
  edad: Texto;
  resumen: Texto;
  profesorIds: string[]; // ids de profesores.ts
}

// Edades de los grupos del horario (no constan en la web)
export interface GrupoHorario {
  id: string; // coincide con el grupo del horario
  edad: Texto;
}

export const GRUPOS_HORARIO: GrupoHorario[] = [
  { id: 'infantil-1', edad: { es: '4 a 5 años', ca: '4 a 5 anys' } }, // TODO: confirmar
  { id: 'infantil-2', edad: { es: '6 a 7 años', ca: '6 a 7 anys' } }, // TODO: confirmar
  { id: 'infantil-3', edad: { es: '8 a 9 años', ca: '8 a 9 anys' } }, // TODO: confirmar
  { id: 'juniors-1', edad: { es: '10 a 12 años', ca: '10 a 12 anys' } }, // TODO: confirmar
  { id: 'juniors-2', edad: { es: '13 a 15 años', ca: '13 a 15 anys' } }, // TODO: confirmar
  { id: 'adults-1', edad: { es: 'Adultos, todos los niveles', ca: 'Adults, tots els nivells' } }, // TODO: confirmar
  { id: 'adults-2', edad: { es: 'Adultos, todos los niveles', ca: 'Adults, tots els nivells' } }, // TODO: confirmar
  { id: 'adults-3', edad: { es: 'Adultos, todos los niveles', ca: 'Adults, tots els nivells' } }, // TODO: confirmar
  { id: 'adults-4', edad: { es: 'Adultos, mañana', ca: 'Adults, matí' } }, // TODO: confirmar
];

export const CLASES: Clase[] = [
  {
    id: 'karate-4-8', disciplina: 'karate',
    nombre: { es: 'Karate infantil', ca: 'Karate infantil' },
    edad: { es: '4 a 8 años', ca: '4 a 8 anys' },
    resumen: { es: 'Iniciación al karate de forma divertida y exámenes de cinturón.', ca: "Iniciació al karate d'una forma divertida i exàmens de cinturó." },
    profesorIds: ['karate-por-confirmar'],
  },
  {
    id: 'karate-9-15', disciplina: 'karate',
    nombre: { es: 'Karate', ca: 'Karate' },
    edad: { es: '9 a 15 años', ca: '9 a 15 anys' },
    resumen: { es: 'Perfeccionar técnicas, movimientos y figuras; exámenes de cinturón.', ca: 'Perfeccionar tècniques, moviments i figures; exàmens de cinturó.' },
    profesorIds: ['karate-por-confirmar'],
  },
  {
    id: 'karate-adultos', disciplina: 'karate',
    nombre: { es: 'Karate adultos', ca: 'Karate adults' },
    edad: { es: 'Desde 16 años', ca: 'A partir de 16 anys' },
    resumen: { es: 'Sin importar condición física ni experiencia; autodefensa y autoconocimiento.', ca: "Sense importar la condició física ni l'experiència; autodefensa i autoconeixement." },
    profesorIds: ['karate-por-confirmar'],
  },
  {
    id: 'kobudo', disciplina: 'kobudo',
    nombre: { es: 'Okinawa Kobudo Matayoshi Ryu', ca: 'Okinawa Kobudo Matayoshi Ryu' },
    edad: { es: 'Edad por confirmar', ca: 'Edat per confirmar' }, // TODO: confirmar
    resumen: { es: 'Armas tradicionales de Okinawa, hermanas gemelas del karate.', ca: "Armes tradicionals d'Okinawa, germanes bessones del karate." },
    profesorIds: ['ivan-borrego'],
  },
  {
    id: 'aikido', disciplina: 'aikido',
    nombre: { es: 'Aikido', ca: 'Aikido' },
    edad: { es: 'Niños y adultos', ca: 'Infants i adults' },
    resumen: { es: 'Arte marcial de no violencia que neutraliza al oponente sin dañarlo.', ca: "Art marcial de no violència que neutralitza l'oponent sense danyar-lo." },
    profesorIds: ['salvador-chaves'],
  },
  {
    id: 'defensa', disciplina: 'defensa',
    nombre: { es: 'Defensa personal', ca: 'Defensa personal' },
    edad: { es: 'Desde 16 años', ca: 'A partir de 16 anys' },
    resumen: { es: 'Prevención, lenguaje no verbal, respirar, golpear y encajar. Sin experiencia previa.', ca: 'Prevenció, llenguatge no verbal, respirar, colpejar i encaixar. Sense experiència prèvia.' },
    profesorIds: ['defensa-por-confirmar'],
  },
  {
    id: 'boxeo', disciplina: 'boxeo',
    nombre: { es: 'Boxeo', ca: 'Boxa' },
    edad: { es: 'Edad por confirmar', ca: 'Edat per confirmar' }, // TODO: confirmar
    resumen: { es: 'Domingos de 11:00 a 12:00.', ca: "Diumenges d'11:00 a 12:00." },
    profesorIds: ['benito-eufemia'],
  },
  {
    id: 'adolescentes', disciplina: 'adolescentes',
    nombre: { es: '100% Adolescents', ca: '100% Adolescents' },
    edad: { es: '12 a 18 años', ca: '12 a 18 anys' },
    resumen: { es: 'Espacio de crecimiento personal: empatía, gestión emocional, límites y confianza.', ca: 'Espai de creixement personal: empatia, gestió emocional, límits i confiança.' },
    profesorIds: ['joana-march'],
  },
];