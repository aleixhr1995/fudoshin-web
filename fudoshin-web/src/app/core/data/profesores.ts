import { Texto } from '../i18n/texto';
import { Disciplina } from './clases';

export interface Profesor {
  id: string;
  nombre: string;
  disciplinas: Disciplina[];
  grados: Texto[];
  bio: Texto;
  foto: string | null; // ruta en public/img
  porConfirmar: boolean;
}

export const POR_CONFIRMAR: Texto = { es: 'Profesor/a por confirmar', ca: 'Professor/a per confirmar' };

export const PROFESORES: Profesor[] = [
  {
    id: 'ivan-borrego', nombre: 'Ivan Borrego', disciplinas: ['kobudo'],
    grados: [
      { es: '5.º dan de Kobudo', ca: '5è dan de Kobudo' },
      { es: '3.º dan de Karate Kushin Kai', ca: '3r dan de Karate Kushin Kai' },
    ],
    bio: { es: 'Alumno directo de Jordi Ferrando y Andrés García, responsables del Kobudo Shindokai en España.', ca: 'Alumne directe de Jordi Ferrando i Andrés García, responsables del Kobudo Shindokai a Espanya.' },
    foto: null, porConfirmar: false,
  },
  {
    id: 'salvador-chaves', nombre: 'Salvador Chaves', disciplinas: ['aikido'],
    grados: [{ es: 'Sensei de aikido', ca: 'Sensei de aikido' }],
    bio: { es: 'Imparte aikido para niños y adultos en el dojo.', ca: 'Imparteix aikido per a infants i adults al dojo.' },
    foto: null, porConfirmar: false,
  },
  {
    id: 'benito-eufemia', nombre: 'Benito Eufemia', disciplinas: ['boxeo'],
    grados: [
      { es: '3.º dan de Full Contact', ca: '3r dan de Full Contact' },
      { es: '2.º dan de Kick Boxing', ca: '2n dan de Kick Boxing' },
    ],
    bio: { es: 'Más de 20 años formando a jóvenes y adultos dentro y fuera del ring.', ca: 'Més de 20 anys formant joves i adults dins i fora del ring.' },
    foto: null, porConfirmar: false,
  },
  {
    id: 'joana-march', nombre: 'Joana March', disciplinas: ['adolescentes'],
    grados: [{ es: 'Graduada en psicología', ca: 'Graduada en psicologia' }],
    bio: { es: 'Acompañamiento y coaching personal con adolescentes.', ca: 'Acompanyament i coaching personal amb adolescents.' },
    foto: null, porConfirmar: false,
  },
  {
    id: 'karate-por-confirmar', nombre: '', disciplinas: ['karate'], // TODO: confirmar
    grados: [], bio: POR_CONFIRMAR, foto: null, porConfirmar: true,
  },
  {
    id: 'defensa-por-confirmar', nombre: '', disciplinas: ['defensa'], // TODO: confirmar
    grados: [], bio: POR_CONFIRMAR, foto: null, porConfirmar: true,
  },
];