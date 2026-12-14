import { Texto } from '../i18n/texto';

export type Dia = 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes' | 'domingo';
export type TipoSesion = 'clase' | 'reservado' | 'sala-abierta';

export interface Sesion {
  dia: Dia;
  inicio: string; // 'HH:mm'
  fin: string;
  grupo: Texto;
  grupoId?: string; // enlaza con GRUPOS_HORARIO de clases.ts
  tipo: TipoSesion;
}

export const DIAS: { id: Dia; nombre: Texto }[] = [
  { id: 'lunes', nombre: { es: 'Lunes', ca: 'Dilluns' } },
  { id: 'martes', nombre: { es: 'Martes', ca: 'Dimarts' } },
  { id: 'miercoles', nombre: { es: 'Miércoles', ca: 'Dimecres' } },
  { id: 'jueves', nombre: { es: 'Jueves', ca: 'Dijous' } },
  { id: 'viernes', nombre: { es: 'Viernes', ca: 'Divendres' } },
  { id: 'domingo', nombre: { es: 'Domingo', ca: 'Diumenge' } },
];

const RESERVADO: Texto = { es: 'Espacio reservado', ca: 'Espai reservat' };
const SALA: Texto = { es: 'Sala abierta: entrenamientos libres', ca: 'Sala oberta: entrenaments lliures' };
const DEFENSA: Texto = { es: 'Defensa personal', ca: 'Defensa personal' };
const KOBUDO: Texto = { es: 'Kobudo', ca: 'Kobudo' };

const karate = (grupo: string): Texto => ({
  es: 'Karate ' + grupo.replace('Adults', 'Adultos'),
  ca: 'Karate ' + grupo,
});
const s = (dia: Dia, inicio: string, fin: string, grupo: Texto, grupoId?: string, tipo: TipoSesion = 'clase'): Sesion =>
  ({ dia, inicio, fin, grupo, grupoId, tipo });

export const HORARIO: Sesion[] = [
  // Mañanas
  s('lunes', '10:00', '11:00', karate('Adults 4'), 'adults-4'),
  s('miercoles', '10:00', '11:00', karate('Adults 4'), 'adults-4'),
  ...(['jueves', 'viernes'] as Dia[]).flatMap(d => [
    s(d, '10:00', '11:00', RESERVADO, undefined, 'reservado'),
    s(d, '11:30', '14:00', RESERVADO, undefined, 'reservado'),
  ]),

  // 17–18 h
  s('lunes', '17:00', '18:00', karate('Infantil 3'), 'infantil-3'),
  s('martes', '17:00', '18:00', karate('Infantil 2'), 'infantil-2'),
  s('miercoles', '17:00', '18:00', karate('Infantil 1'), 'infantil-1'),
  s('jueves', '17:00', '18:00', karate('Infantil 2'), 'infantil-2'),
  s('viernes', '17:00', '18:00', { es: 'Aikido niños', ca: 'Aikido infants' }), // TODO: confirmar

  // 18–19 h
  s('lunes', '18:00', '19:00', karate('Juniors 1'), 'juniors-1'),
  s('martes', '18:00', '19:00', karate('Infantil 3'), 'infantil-3'),
  s('miercoles', '18:00', '19:00', karate('Infantil 2'), 'infantil-2'),
  s('jueves', '18:00', '19:00', karate('Infantil 3'), 'infantil-3'),
  s('viernes', '18:00', '19:00', SALA, undefined, 'sala-abierta'),

  // 19–20 h (lunes y miércoles hay dos grupos a la vez)
  s('lunes', '19:00', '20:00', karate('Juniors 1'), 'juniors-1'),
  s('lunes', '19:00', '20:00', DEFENSA),
  s('martes', '19:00', '20:00', karate('Juniors 2'), 'juniors-2'),
  s('miercoles', '19:00', '20:00', karate('Juniors 1'), 'juniors-1'),
  s('miercoles', '19:00', '20:00', DEFENSA),
  s('jueves', '19:00', '20:00', karate('Juniors 2'), 'juniors-2'),
  s('viernes', '19:00', '20:00', SALA, undefined, 'sala-abierta'),

  // 20–21 h
  s('lunes', '20:00', '21:00', karate('Adults 3'), 'adults-3'),
  s('martes', '20:00', '21:00', karate('Adults 1'), 'adults-1'),
  s('miercoles', '20:00', '21:00', karate('Adults 3'), 'adults-3'),
  s('jueves', '20:00', '21:00', karate('Adults 1'), 'adults-1'),
  s('viernes', '20:00', '21:00', SALA, undefined, 'sala-abierta'),

  // 21–22 h
  s('lunes', '21:00', '22:00', KOBUDO),
  s('martes', '21:00', '22:00', karate('Adults 2'), 'adults-2'),
  s('miercoles', '21:00', '22:00', { es: 'Aikido adultos', ca: 'Aikido adults' }), // TODO: confirmar
  s('jueves', '21:00', '22:00', karate('Adults 2'), 'adults-2'),
  s('viernes', '21:00', '22:00', SALA, undefined, 'sala-abierta'),

  // Fin de semana
  s('domingo', '11:00', '12:00', { es: 'Boxeo', ca: 'Boxa' }),
];