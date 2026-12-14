import { Texto } from '../i18n/texto';
import { Disciplina } from './clases';

export interface Tarifa {
  disciplina: Disciplina;
  actividad: Texto;
  unaClase: number | null;  // €/mes, 1 clase a la semana
  dosClases: number | null; // €/mes, 2 clases a la semana
  nota?: Texto;             // para tarifas distintas (mensual o trimestral)
}

export const TARIFAS: Tarifa[] = [
  { disciplina: 'karate', actividad: { es: 'Karate', ca: 'Karate' }, unaClase: 40, dosClases: 55 },
  { disciplina: 'kobudo', actividad: { es: 'Kobudo', ca: 'Kobudo' }, unaClase: 40, dosClases: 55 },
  { disciplina: 'defensa', actividad: { es: 'Defensa personal', ca: 'Defensa personal' }, unaClase: 40, dosClases: 55 },
  { disciplina: 'aikido', actividad: { es: 'Aikido', ca: 'Aikido' }, unaClase: 40, dosClases: 55 }, // TODO: confirmar
  { disciplina: 'boxeo', actividad: { es: 'Boxeo', ca: 'Boxa' }, unaClase: 40, dosClases: null }, // TODO: confirmar
  {
    disciplina: 'adolescentes', actividad: { es: '100% Adolescents', ca: '100% Adolescents' },
    unaClase: null, dosClases: null,
    nota: { es: '50 €/mes o 135 €/trimestre (45 €/mes)', ca: '50 €/mes o 135 €/trimestre (45 €/mes)' },
  },
];

export const TARIFA_PLANA = 85; // clases ilimitadas de cualquier actividad
export const MATRICULA = 30;
export const CLASE_PRUEBA_GRATIS = true;