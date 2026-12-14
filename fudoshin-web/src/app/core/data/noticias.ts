import { Texto } from '../i18n/texto';

export type Categoria = 'aniversario' | 'dojo' | 'competicion' | 'examenes';

export interface Noticia {
  id: string;
  fecha: string; // 'AAAA-MM-DD'
  categoria: Categoria;
  titulo: Texto;
  resumen: Texto;
  texto: Texto;
}

export const CATEGORIAS: Record<Categoria, Texto> = {
  aniversario: { es: 'Aniversario', ca: 'Aniversari' },
  dojo: { es: 'Dojo', ca: 'Dojo' },
  competicion: { es: 'Competición', ca: 'Competició' },
  examenes: { es: 'Exámenes', ca: 'Exàmens' },
};

// Todas son de ejemplo hasta tener las reales
export const NOTICIAS: Noticia[] = [
  {
    id: '10-anos', fecha: '2026-12-01', categoria: 'aniversario', // TODO: confirmar
    titulo: { es: 'Fudoshin Dojo cumple 10 años', ca: 'Fudoshin Dojo fa 10 anys' },
    resumen: {
      es: 'En 2016 abrimos las puertas en Gràcia. Diez años después lo celebramos con toda la familia del dojo.',
      ca: 'El 2016 vam obrir les portes a Gràcia. Deu anys després ho celebrem amb tota la família del dojo.',
    },
    texto: {
      es: 'Gracias a todos los alumnos, familias y profesores que habéis hecho posible esta década. Pronto anunciaremos la fecha de la celebración.',
      ca: 'Gràcies a tots els alumnes, famílies i professors que heu fet possible aquesta dècada. Aviat anunciarem la data de la celebració.',
    },
  },
  {
    id: 'examenes-diciembre', fecha: '2026-11-20', categoria: 'examenes', // TODO: confirmar
    titulo: { es: 'Exámenes de cinturón de diciembre', ca: 'Exàmens de cinturó de desembre' },
    resumen: {
      es: 'Los grupos infantiles y juniors se examinan antes de las vacaciones de Navidad.',
      ca: 'Els grups infantils i juniors s\'examinen abans de les vacances de Nadal.',
    },
    texto: {
      es: 'Los profesores informarán a cada alumno del día y la hora de su examen.',
      ca: 'Els professors informaran cada alumne del dia i l\'hora del seu examen.',
    },
  },
  {
    id: 'adolescentes', fecha: '2026-09-15', categoria: 'dojo', // TODO: confirmar
    titulo: { es: 'Nuevo grupo 100% Adolescentes', ca: 'Nou grup 100% Adolescents' },
    resumen: {
      es: 'Un grupo pensado para jóvenes de 12 a 18 años, con Joana March.',
      ca: 'Un grup pensat per a joves de 12 a 18 anys, amb Joana March.',
    },
    texto: {
      es: 'La primera clase es gratuita. Escríbenos para reservar tu plaza.',
      ca: 'La primera classe és gratuïta. Escriu-nos per reservar la teva plaça.',
    },
  },
];