import { Texto } from '../i18n/texto';

export interface Foto { src: string; alt: Texto; }
export interface Video { titulo: Texto; src: string; poster: string; porConfirmar: boolean; }

// Las fotos van en public/img/galeria (mejor en .webp)

export type CategoriaAlbum = 'competiciones' | 'examenes' | 'entrenamientos' | 'dojo' | 'defensa-personal';

export const CATEGORIAS_ALBUM: Record<CategoriaAlbum, Texto> = {
  competiciones: { es: 'Competiciones', ca: 'Competicions' },
  examenes: { es: 'Exámenes', ca: 'Exàmens' },
  entrenamientos: { es: 'Entrenamientos', ca: 'Entrenaments' },
  dojo: { es: 'Dojo y fiestas', ca: 'Dojo i festes' },
  'defensa-personal': { es: 'Defensa personal', ca: 'Defensa personal' },
};

export interface Album {
  id: string;            // kebab-case, único
  titulo: Texto;
  fecha: string;         // 'AAAA-MM' (o 'AAAA' si no se conoce el mes): orden y título del año
  categoria: CategoriaAlbum;
  portada: number;       // índice dentro de fotos para la portada
  fotos: Foto[];
}

// Álbumes de más reciente a más antiguo
export const ALBUMES: Album[] = [
  {
    id: 'entrega-cinturones-2026',
    titulo: { es: 'Entrega de cinturones', ca: 'Lliurament de cinturons' },
    fecha: '2026-12',
    categoria: 'examenes',
    portada: 2,
    fotos: [
      { src: 'img/galeria/entrega-cinturones-2026-01.webp', alt: { es: 'Alumnos de espaldas, formados en el pasillo del dojo antes de la ceremonia', ca: 'Alumnes d\'esquena, formats al passadís del dojo abans de la cerimònia' } },
      { src: 'img/galeria/entrega-cinturones-2026-02.webp', alt: { es: 'Alumnos reunidos de pie en el dojo durante la entrega de cinturones', ca: 'Alumnes reunits drets al dojo durant el lliurament de cinturons' } },
      { src: 'img/galeria/entrega-cinturones-2026-03.webp', alt: { es: 'Foto de grupo de alumnos y profesores con diplomas y cinturones de colores en el dojo', ca: 'Foto de grup d\'alumnes i professors amb diplomes i cinturons de colors al dojo' } },
      { src: 'img/galeria/entrega-cinturones-2026-04.webp', alt: { es: 'Foto de grupo de alumnos y profesores con diplomas y cinturones de colores en el dojo', ca: 'Foto de grup d\'alumnes i professors amb diplomes i cinturons de colors al dojo' } },
      { src: 'img/galeria/entrega-cinturones-2026-05.webp', alt: { es: 'Alumno con cinturón azul saludando al profesor con un apretón de manos', ca: 'Alumne amb cinturó blau saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-06.webp', alt: { es: 'Alumno ajustándose el cinturón azul ante el profesor', ca: 'Alumne ajustant-se el cinturó blau davant del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-07.webp', alt: { es: 'Alumno con cinturón negro recibiendo un cinturón de manos del profesor', ca: 'Alumne amb cinturó negre rebent un cinturó de mans del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-08.webp', alt: { es: 'Alumno con cinturón negro saludando al profesor con un apretón de manos', ca: 'Alumne amb cinturó negre saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-09.webp', alt: { es: 'Alumno con cinturón azul de pie ante el profesor', ca: 'Alumne amb cinturó blau dret davant del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-10.webp', alt: { es: 'Alumno con cinturón verde recibiendo un cinturón azul de manos del profesor', ca: 'Alumne amb cinturó verd rebent un cinturó blau de mans del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-11.webp', alt: { es: 'Alumna con cinturón azul saludando al profesor con un apretón de manos', ca: 'Alumna amb cinturó blau saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-12.webp', alt: { es: 'Alumna con cinturón verde saludando al profesor con un apretón de manos', ca: 'Alumna amb cinturó verd saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-13.webp', alt: { es: 'Alumna con cinturón verde inclinándose para saludar al profesor con un apretón de manos', ca: 'Alumna amb cinturó verd inclinant-se per saludar el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-14.webp', alt: { es: 'Alumno ajustándose el cinturón azul ante el profesor', ca: 'Alumne ajustant-se el cinturó blau davant del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-15.webp', alt: { es: 'Profesor entregando un cinturón azul a un alumno', ca: 'Professor lliurant un cinturó blau a un alumne' } },
      { src: 'img/galeria/entrega-cinturones-2026-16.webp', alt: { es: 'Alumna con cinturón verde saludando al profesor con un apretón de manos', ca: 'Alumna amb cinturó verd saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-17.webp', alt: { es: 'Alumna con cinturón verde abrazando al profesor', ca: 'Alumna amb cinturó verd abraçant el professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-18.webp', alt: { es: 'Alumna con cinturón verde saludando al profesor con un apretón de manos', ca: 'Alumna amb cinturó verd saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-19.webp', alt: { es: 'Profesor entregando un cinturón naranja a una alumna', ca: 'Professor lliurant un cinturó taronja a una alumna' } },
      { src: 'img/galeria/entrega-cinturones-2026-20.webp', alt: { es: 'Profesor ayudando a una alumna a ponerse el cinturón naranja', ca: 'Professor ajudant una alumna a posar-se el cinturó taronja' } },
      { src: 'img/galeria/entrega-cinturones-2026-21.webp', alt: { es: 'Alumna con su nuevo cinturón naranja de pie ante el profesor', ca: 'Alumna amb el seu nou cinturó taronja dreta davant del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-22.webp', alt: { es: 'Alumna con cinturón amarillo y naranja recibiendo un cinturón de manos de la profesora', ca: 'Alumna amb cinturó groc i taronja rebent un cinturó de mans de la professora' } },
      { src: 'img/galeria/entrega-cinturones-2026-23.webp', alt: { es: 'Alumna con cinturón naranja saludando a la profesora con un apretón de manos', ca: 'Alumna amb cinturó taronja saludant la professora amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-24.webp', alt: { es: 'Alumna con cinturón naranja abrazando al profesor', ca: 'Alumna amb cinturó taronja abraçant el professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-25.webp', alt: { es: 'Profesor entregando un cinturón amarillo a una alumna', ca: 'Professor lliurant un cinturó groc a una alumna' } },
      { src: 'img/galeria/entrega-cinturones-2026-26.webp', alt: { es: 'Alumna con cinturón amarillo saludando al profesor con un apretón de manos', ca: 'Alumna amb cinturó groc saludant el professor amb una encaixada de mans' } },
      { src: 'img/galeria/entrega-cinturones-2026-27.webp', alt: { es: 'Alumna con su nuevo cinturón amarillo de pie ante el profesor', ca: 'Alumna amb el seu nou cinturó groc dreta davant del professor' } },
      { src: 'img/galeria/entrega-cinturones-2026-28.webp', alt: { es: 'Alumno recibiendo un cinturón amarillo ante la pancarta de Fudoshin Dojo', ca: 'Alumne rebent un cinturó groc davant la pancarta de Fudoshin Dojo' } },
      { src: 'img/galeria/entrega-cinturones-2026-29.webp', alt: { es: 'Alumno con cinturón amarillo recibiendo un cinturón ante la pancarta de Fudoshin Dojo', ca: 'Alumne amb cinturó groc rebent un cinturó davant la pancarta de Fudoshin Dojo' } },
    ],
  },
  {
    id: 'celebracion-septiembre-2024',
    titulo: { es: 'Celebración del grupo', ca: 'Celebració del grup' },
    fecha: '2024-09',
    categoria: 'dojo',
    portada: 2,
    fotos: [
      { src: 'img/galeria/encuentro-social-2024-1.webp', alt: { es: 'Grupo de adultos reunidos en la barra de un local decorado con globos, septiembre de 2024', ca: 'Grup d\'adults reunits a la barra d\'un local decorat amb globus, setembre de 2024' } },
      { src: 'img/galeria/encuentro-en-el-dojo-2024-1.webp', alt: { es: 'Grupo de personas, algunas con kimono, sentadas en círculo en el suelo de madera de una sala, septiembre de 2024', ca: 'Grup de persones, algunes amb quimono, assegudes en cercle a terra de fusta d\'una sala, setembre de 2024' } },
      { src: 'img/galeria/celebracion-cumpleanos-2024-1.webp', alt: { es: 'Celebración de cumpleaños del grupo en un restaurante, septiembre de 2024', ca: 'Celebració d\'aniversari del grup en un restaurant, setembre de 2024' } },
      { src: 'img/galeria/encuentro-restaurante-2024-1.webp', alt: { es: 'Grupo de adultos charlando en un restaurante decorado con globos, septiembre de 2024', ca: 'Grup d\'adults xerrant en un restaurant decorat amb globus, setembre de 2024' } },
      { src: 'img/galeria/encuentro-restaurante-2024-2.webp', alt: { es: 'Grupo de adultos sentados a la mesa en un restaurante decorado con globos, septiembre de 2024', ca: 'Grup d\'adults asseguts a taula en un restaurant decorat amb globus, setembre de 2024' } },
    ],
  },
  {
    id: 'practica-pabellon-agosto-2024',
    titulo: { es: 'Práctica en el pabellón', ca: 'Pràctica al pavelló' },
    fecha: '2024-08',
    categoria: 'entrenamientos',
    portada: 1,
    fotos: [
      { src: 'img/galeria/entrenamiento-bo-2024-2.webp', alt: { es: 'Práctica con bo en grupo, agosto de 2024', ca: 'Pràctica amb bo en grup, agost de 2024' } },
      { src: 'img/galeria/practica-grupo-pabellon-2024-1.webp', alt: { es: 'Grupo de practicantes vestidos de negro realizando técnicas en un pabellón, agosto de 2024', ca: 'Grup de practicants vestits de negre fent tècniques en un pavelló, agost de 2024' } },
      { src: 'img/galeria/revision-papeles-pabellon-2024-1.webp', alt: { es: 'Tres hombres con kimono negro revisando unos papeles en un pabellón, agosto de 2024', ca: 'Tres homes amb quimono negre revisant uns papers en un pavelló, agost de 2024' } },
      { src: 'img/galeria/entrenamiento-bo-2024-5.webp', alt: { es: 'Instructor practicando con bo, agosto de 2024', ca: 'Instructor practicant amb bo, agost de 2024' } },
    ],
  },
  {
    id: 'diplomas-dojo-agosto-2024',
    titulo: { es: 'Entrega de diplomas en el dojo', ca: 'Lliurament de diplomes al dojo' },
    fecha: '2024-08',
    categoria: 'dojo',
    portada: 1,
    fotos: [
      { src: 'img/galeria/alumnos-arrodillados-dojo-2024-1.webp', alt: { es: 'Karatekas arrodillados en el suelo de madera del dojo, agosto de 2024', ca: 'Karateques agenollats a terra de fusta del dojo, agost de 2024' } },
      { src: 'img/galeria/foto-grupo-dojo-2024-1.webp', alt: { es: 'Foto de grupo de alumnos con sus diplomas en el dojo, agosto de 2024', ca: 'Foto de grup d\'alumnes amb els seus diplomes al dojo, agost de 2024' } },
      { src: 'img/galeria/foto-grupo-dojo-2024-2.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, agosto de 2024', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, agost de 2024' } },
    ],
  }, // TODO: confirmar — Fotos de grupo con diplomas; la foto de karatekas arrodillados se incluye por ser del mismo día (4 de agosto de 2024) y del dojo
  {
    id: 'practica-dojo-junio-2024',
    titulo: { es: 'Práctica en el dojo', ca: 'Pràctica al dojo' },
    fecha: '2024-06',
    categoria: 'entrenamientos',
    portada: 0,
    fotos: [
      { src: 'img/galeria/practica-dojo-2024-1.webp', alt: { es: 'Alumna realizando una técnica en el dojo, junio de 2024', ca: 'Alumna fent una tècnica al dojo, juny de 2024' } },
      { src: 'img/galeria/practica-dojo-2024-2.webp', alt: { es: 'Dos alumnas practicando frente a frente en el dojo, junio de 2024', ca: 'Dues alumnes practicant l\'una davant de l\'altra al dojo, juny de 2024' } },
      { src: 'img/galeria/practica-dojo-2024-3.webp', alt: { es: 'Alumna realizando una técnica en el dojo, junio de 2024', ca: 'Alumna fent una tècnica al dojo, juny de 2024' } },
      { src: 'img/galeria/practica-dojo-2024-4.webp', alt: { es: 'Dos alumnos practicando frente a frente en el dojo, junio de 2024', ca: 'Dos alumnes practicant l\'un davant de l\'altre al dojo, juny de 2024' } },
    ],
  }, // TODO: confirmar — La fecha sale del nombre de archivo; que sean un examen es solo una suposición, por eso la categoría es entrenamientos
  {
    id: 'merienda-junio-2024',
    titulo: { es: 'Merienda de los alumnos infantiles', ca: 'Berenar dels alumnes infantils' },
    fecha: '2024-06',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/merienda-ninos-2024-1.webp', alt: { es: 'Merienda de los alumnos infantiles en el dojo, junio de 2024', ca: 'Berenar dels alumnes infantils al dojo, juny de 2024' } },
    ],
  },
  {
    id: 'entreno-playa-junio-2024',
    titulo: { es: 'Entreno en la playa', ca: 'Entrenament a la platja' },
    fecha: '2024-06',
    categoria: 'entrenamientos',
    portada: 0,
    fotos: [
      { src: 'img/galeria/entrenamiento-playa-mar-2024-1.webp', alt: { es: 'Grupo de karatekas practicando técnicas de pie dentro del mar, junio de 2024', ca: 'Grup de karateques practicant tècniques drets dins del mar, juny de 2024' } },
      { src: 'img/galeria/entrenamiento-playa-2024-1.webp', alt: { es: 'Entrenamiento de kárate en la playa, junio de 2024', ca: 'Entrenament de karate a la platja, juny de 2024' } },
      { src: 'img/galeria/entrenamiento-playa-2024-2.webp', alt: { es: 'Práctica de kárate en la playa, junio de 2024', ca: 'Pràctica de karate a la platja, juny de 2024' } },
    ],
  },
  {
    id: 'entrenamiento-infantil-febrero-2024',
    titulo: { es: 'Entrenamiento infantil con guantes', ca: 'Entrenament infantil amb guants' },
    fecha: '2024-02',
    categoria: 'entrenamientos',
    portada: 0,
    fotos: [
      { src: 'img/galeria/entrenamiento-infantil-guantes-2024-1.webp', alt: { es: 'Niño entrenando con guantes de boxeo en una sala, febrero de 2024', ca: 'Nen entrenant amb guants de boxa en una sala, febrer de 2024' } },
    ],
  },
  {
    id: 'navidad-enero-2024',
    titulo: { es: 'Foto de grupo con gorros de Papá Noel', ca: 'Foto de grup amb barrets de Pare Noel' },
    fecha: '2024-01',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/foto-grupo-navidad-2024-1.webp', alt: { es: 'Foto de grupo de los alumnos infantiles con gorros de Papá Noel, enero de 2024', ca: 'Foto de grup dels alumnes infantils amb barrets de Pare Noel, gener de 2024' } },
    ],
  },
  {
    id: 'carnaval-febrero-2023',
    titulo: { es: 'Carnaval en el dojo', ca: 'Carnaval al dojo' },
    fecha: '2023-02',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/carnaval-dojo-2023-1.webp', alt: { es: 'Fiesta de carnaval con disfraces en el dojo, febrero de 2023', ca: 'Festa de carnaval amb disfresses al dojo, febrer de 2023' } },
    ],
  },
  {
    id: 'diplomas-julio-2022',
    titulo: { es: 'Diplomas y fotos de grupo en el dojo', ca: 'Diplomes i fotos de grup al dojo' },
    fecha: '2022-07',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/foto-grupo-dojo-2022-1.webp', alt: { es: 'Foto de grupo de alumnos y profesores en el dojo, julio de 2022', ca: 'Foto de grup d\'alumnes i professors al dojo, juliol de 2022' } },
      { src: 'img/galeria/alumnas-diplomas-2022-1.webp', alt: { es: 'Cuatro alumnas con sus diplomas en el dojo, julio de 2022', ca: 'Quatre alumnes amb els seus diplomes al dojo, juliol de 2022' } },
      { src: 'img/galeria/entrega-diploma-2022-1.webp', alt: { es: 'Profesor junto a una alumna que muestra su diploma en el dojo, julio de 2022', ca: 'Professor al costat d\'una alumna que mostra el seu diploma al dojo, juliol de 2022' } },
    ],
  },
  {
    id: 'diplomas-infantiles-junio-2022',
    titulo: { es: 'Diplomas de los alumnos infantiles', ca: 'Diplomes dels alumnes infantils' },
    fecha: '2022-06',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/grupo-juniors-dojo-2022-1.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, junio de 2022', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, juny de 2022' } },
    ],
  },
  {
    id: 'entrenamiento-infantil-marzo-2022',
    titulo: { es: 'Entrenamiento infantil en el dojo', ca: 'Entrenament infantil al dojo' },
    fecha: '2022-03',
    categoria: 'entrenamientos',
    portada: 0,
    fotos: [
      { src: 'img/galeria/entrenamiento-infantil-paos-2022-1.webp', alt: { es: 'Niños golpeando paos que sujetan sus compañeros, con aros en el suelo del dojo, marzo de 2022', ca: 'Infants colpejant paos que subjecten els seus companys, amb cèrcols a terra del dojo, març de 2022' } },
      { src: 'img/galeria/entrenamiento-infantil-aros-2022-2.webp', alt: { es: 'Niños inclinados dentro de aros colocados en el suelo del dojo, marzo de 2022', ca: 'Infants inclinats dins de cèrcols col·locats a terra del dojo, març de 2022' } },
    ],
  },
  {
    id: 'disfraces-febrero-2022',
    titulo: { es: 'Alumnos infantiles disfrazados', ca: 'Alumnes infantils disfressats' },
    fecha: '2022-02',
    categoria: 'dojo',
    portada: 1,
    fotos: [
      { src: 'img/galeria/fiesta-infantil-dojo-2022-1.webp', alt: { es: 'Grupo de alumnos infantiles disfrazados y con mascarilla posando en el dojo, febrero de 2022', ca: 'Grup d\'alumnes infantils disfressats i amb mascareta posant al dojo, febrer de 2022' } },
      { src: 'img/galeria/fiesta-infantil-dojo-2022-2.webp', alt: { es: 'Grupo de alumnos infantiles y adultos disfrazados posando en el dojo, febrero de 2022', ca: 'Grup d\'alumnes infantils i adults disfressats posant al dojo, febrer de 2022' } },
      { src: 'img/galeria/fiesta-infantil-dojo-2022-3.webp', alt: { es: 'Grupo de alumnos infantiles disfrazados posando en el dojo, febrero de 2022', ca: 'Grup d\'alumnes infantils disfressats posant al dojo, febrer de 2022' } },
    ],
  },
  {
    id: 'diplomas-infantiles-2022',
    titulo: { es: 'Diplomas de los alumnos infantiles', ca: 'Diplomes dels alumnes infantils' },
    fecha: '2022',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/grupo-juniors-dojo-2022-2.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, 2022', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, 2022' } },
    ],
  }, // TODO: confirmar — Sin fecha exacta: el nombre de archivo es «editada web juniors»
  {
    id: 'clases-infantiles-2021',
    titulo: { es: 'Clases infantiles en el dojo', ca: 'Classes infantils al dojo' },
    fecha: '2021-04',
    categoria: 'entrenamientos',
    portada: 0,
    fotos: [
      { src: 'img/galeria/clase-infantil-2021-1.webp', alt: { es: 'Niños tumbados sobre el tatami con mascarilla, abril de 2021', ca: 'Infants estirats sobre el tatami amb mascareta, abril de 2021' } },
      { src: 'img/galeria/clase-infantil-2021-2.webp', alt: { es: 'Niños en fila posando con los puños levantados sobre el tatami, abril de 2021', ca: 'Infants en fila posant amb els punys aixecats sobre el tatami, abril de 2021' } },
      { src: 'img/galeria/clase-juvenil-2021-1.webp', alt: { es: 'Foto de grupo de alumnas jóvenes en el dojo, abril de 2021', ca: 'Foto de grup d\'alumnes joves al dojo, abril de 2021' } },
      { src: 'img/galeria/clase-infantil-2021-3.webp', alt: { es: 'Niños tumbados sobre el tatami con mascarilla, marzo de 2021', ca: 'Infants estirats sobre el tatami amb mascareta, març de 2021' } },
    ],
  },
  {
    id: 'momentos-dojo-julio-2020',
    titulo: { es: 'Momentos en el dojo', ca: 'Moments al dojo' },
    fecha: '2020-07',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/foto-grupo-dojo-2020-1.webp', alt: { es: 'Foto de grupo de alumnos y profesores en el dojo, julio de 2020', ca: 'Foto de grup d\'alumnes i professors al dojo, juliol de 2020' } },
      { src: 'img/galeria/celebracion-alumnos-2020-1.webp', alt: { es: 'Dos alumnos celebrando con los brazos en alto, julio de 2020', ca: 'Dos alumnes celebrant amb els braços enlaire, juliol de 2020' } },
      { src: 'img/galeria/entrega-cinturon-2020-1.webp', alt: { es: 'Dos karatekas sujetando un cinturón naranja en el dojo, julio de 2020', ca: 'Dos karateques subjectant un cinturó taronja al dojo, juliol de 2020' } },
      { src: 'img/galeria/foto-grupo-dojo-2020-2.webp', alt: { es: 'Foto de grupo de alumnos posando en el dojo, julio de 2020', ca: 'Foto de grup d\'alumnes posant al dojo, juliol de 2020' } },
    ],
  },
  {
    id: 'diplomas-julio-2019',
    titulo: { es: 'Dos karatekas con sus diplomas', ca: 'Dos karateques amb els seus diplomes' },
    fecha: '2019-07',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/entrega-diplomas-2019-1.webp', alt: { es: 'Dos karatekas con sus diplomas, julio de 2019', ca: 'Dos karateques amb els seus diplomes, juliol de 2019' } },
    ],
  },
  {
    id: 'torneo-sant-andreu-2019',
    titulo: { es: '16.º Torneo de Sant Andreu de la Barca', ca: '16è Torneig de Sant Andreu de la Barca' },
    fecha: '2019-04',
    categoria: 'competiciones',
    portada: 0,
    fotos: [
      { src: 'img/galeria/torneo-sant-andreu-2019-1.webp', alt: { es: 'Grupo de alumnos realizando un kata en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Grup d\'alumnes fent un kata al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
      { src: 'img/galeria/torneo-sant-andreu-2019-2.webp', alt: { es: 'Participantes formados de espaldas en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Participants formats d\'esquena al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
      { src: 'img/galeria/torneo-sant-andreu-2019-3.webp', alt: { es: 'Grupo de participantes realizando un kata en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Grup de participants fent un kata al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
    ],
  },
  {
    id: 'examen-grados-2018',
    titulo: { es: 'Examen de grados', ca: 'Examen de graus' },
    fecha: '2018-06',
    categoria: 'examenes',
    portada: 0,
    fotos: [
      { src: 'img/galeria/examen-grados-1.webp', alt: { es: 'Examen de grados: el profesor ajusta el cinturón a un alumno', ca: 'Examen de graus: el professor ajusta el cinturó a un alumne' } },
      { src: 'img/galeria/examen-grados-2.webp', alt: { es: 'Examen de grados: alumna junto a su profesor', ca: 'Examen de graus: alumna al costat del seu professor' } },
      { src: 'img/galeria/examen-grados-3.webp', alt: { es: 'Examen de grados: alumna junto a su profesor', ca: 'Examen de graus: alumna al costat del seu professor' } },
      { src: 'img/galeria/examen-grados-4.webp', alt: { es: 'Examen de grados: alumno junto a su profesor', ca: 'Examen de graus: alumne al costat del seu professor' } },
      { src: 'img/galeria/examen-grados-5.webp', alt: { es: 'Examen de grados: celebración del grupo tras el examen', ca: 'Examen de graus: celebració del grup després de l\'examen' } },
    ],
  },
  {
    id: 'sant-andreu-abril-2018',
    titulo: { es: 'Sant Andreu de la Barca, abril de 2018', ca: 'Sant Andreu de la Barca, abril de 2018' },
    fecha: '2018-04',
    categoria: 'competiciones',
    portada: 0,
    fotos: [
      { src: 'img/galeria/sant-andreu-abril-2018-1.webp', alt: { es: 'Foto de grupo en Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup a Sant Andreu de la Barca, abril de 2018' } },
      { src: 'img/galeria/sant-andreu-abril-2018-2.webp', alt: { es: 'Foto de grupo con la pancarta del dojo y trofeos en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup amb la pancarta del dojo i trofeus al pavelló de Sant Andreu de la Barca, abril de 2018' } },
      { src: 'img/galeria/sant-andreu-abril-2018-3.webp', alt: { es: 'Foto de grupo en Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup a Sant Andreu de la Barca, abril de 2018' } },
      { src: 'img/galeria/sant-andreu-abril-2018-4.webp', alt: { es: 'Foto de grupo con la pancarta del dojo y trofeos en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup amb la pancarta del dojo i trofeus al pavelló de Sant Andreu de la Barca, abril de 2018' } },
      { src: 'img/galeria/sant-andreu-abril-2018-5.webp', alt: { es: 'Tres alumnas con trofeos posando junto a varios adultos en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Tres alumnes amb trofeus posant al costat de diversos adults al pavelló de Sant Andreu de la Barca, abril de 2018' } },
      { src: 'img/galeria/sant-andreu-abril-2018-6.webp', alt: { es: 'Alumnos sentados en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Alumnes asseguts al pavelló de Sant Andreu de la Barca, abril de 2018' } },
    ],
  },
  {
    id: 'competicion-fuji-dojo-2017',
    titulo: { es: 'Competición Fuji Dojo', ca: 'Competició Fuji Dojo' },
    fecha: '2017-12',
    categoria: 'competiciones',
    portada: 0,
    fotos: [
      { src: 'img/galeria/competicion-fuji-dojo-2017-1.webp', alt: { es: 'Foto de grupo de karatekas con medallas y trofeos en la Competición Fuji Dojo, diciembre de 2017', ca: 'Foto de grup de karateques amb medalles i trofeus a la Competició Fuji Dojo, desembre de 2017' } },
      { src: 'img/galeria/competicion-fuji-dojo-2017-2.webp', alt: { es: 'Foto de grupo de karatekas arrodillados con trofeos en la Competición Fuji Dojo, diciembre de 2017', ca: 'Foto de grup de karateques agenollats amb trofeus a la Competició Fuji Dojo, desembre de 2017' } },
    ],
  },
  {
    id: 'defensa-personal-octubre-2017',
    titulo: { es: 'Curso de defensa personal', ca: 'Curs de defensa personal' },
    fecha: '2017-10',
    categoria: 'defensa-personal',
    portada: 0,
    fotos: [
      { src: 'img/galeria/defensa-personal-2017-1.webp', alt: { es: 'Foto de grupo de los participantes del curso de defensa personal en el dojo, octubre de 2017', ca: 'Foto de grup dels participants del curs de defensa personal al dojo, octubre de 2017' } },
      { src: 'img/galeria/defensa-personal-2017-2.webp', alt: { es: 'Curso de defensa personal: práctica en el dojo, octubre de 2017', ca: 'Curs de defensa personal: pràctica al dojo, octubre de 2017' } },
      { src: 'img/galeria/defensa-personal-2017-3.webp', alt: { es: 'Curso de defensa personal: práctica con protecciones, octubre de 2017', ca: 'Curs de defensa personal: pràctica amb proteccions, octubre de 2017' } },
    ],
  },
  {
    id: 'otros-momentos',
    titulo: { es: 'Otros momentos', ca: 'Altres moments' },
    fecha: '2018',
    categoria: 'dojo',
    portada: 0,
    fotos: [
      { src: 'img/galeria/pancarta-competiciones-1.webp', alt: { es: 'El equipo del dojo con la nueva pancarta para las competiciones', ca: 'L\'equip del dojo amb la nova pancarta per a les competicions' } },
      { src: 'img/galeria/pancarta-competiciones-2.webp', alt: { es: 'El equipo del dojo posando con la pancarta de Fudoshin Dojo', ca: 'L\'equip del dojo posant amb la pancarta de Fudoshin Dojo' } },
      { src: 'img/galeria/alumno-kata-dojo-1.webp', alt: { es: 'Alumno con cinturón amarillo realizando una técnica en el dojo', ca: 'Alumne amb cinturó groc fent una tècnica al dojo' } },
      { src: 'img/galeria/foto-grupo-gimnasio-1.webp', alt: { es: 'Foto de grupo de alumnos en un gimnasio', ca: 'Foto de grup d\'alumnes en un gimnàs' } },
      { src: 'img/galeria/karateka-acompanante-1.webp', alt: { es: 'Karateka con kimono posando junto a un hombre en una sala', ca: 'Karateka amb quimono posant al costat d\'un home en una sala' } },
      { src: 'img/galeria/curso-defensa-personal-1.webp', alt: { es: 'Curso de defensa personal: dos personas practicando un agarre de muñeca', ca: 'Curs de defensa personal: dues persones practicant una agafada de canell' } },
    ],
  }, // TODO: confirmar — Fotos sin fecha ni título en Wix, de eventos distintos; 2018 es solo una estimación (se subieron en noviembre de 2019)
];

// Vista previa de la portada: las mismas 6 primeras fotos que antes
export const FOTOS: Foto[] = [
  { src: 'img/galeria/entrenamiento-playa-mar-2024-1.webp', alt: { es: 'Grupo de karatekas practicando técnicas de pie dentro del mar, junio de 2024', ca: 'Grup de karateques practicant tècniques drets dins del mar, juny de 2024' } },
  { src: 'img/galeria/entrenamiento-playa-2024-1.webp', alt: { es: 'Entrenamiento de kárate en la playa, junio de 2024', ca: 'Entrenament de karate a la platja, juny de 2024' } },
  { src: 'img/galeria/grupo-juniors-dojo-2022-1.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, junio de 2022', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, juny de 2022' } },
  { src: 'img/galeria/sant-andreu-abril-2018-1.webp', alt: { es: 'Foto de grupo en Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup a Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/torneo-sant-andreu-2019-1.webp', alt: { es: 'Grupo de alumnos realizando un kata en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Grup d\'alumnes fent un kata al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
  { src: 'img/galeria/competicion-fuji-dojo-2017-1.webp', alt: { es: 'Foto de grupo de karatekas con medallas y trofeos en la Competición Fuji Dojo, diciembre de 2017', ca: 'Foto de grup de karateques amb medalles i trofeus a la Competició Fuji Dojo, desembre de 2017' } },
];

export const VIDEOS: Video[] = [
  // Los vídeos y sus posters van en public/videos
  {
    titulo: { es: '16.º Torneo de Sant Andreu de la Barca, 2019', ca: '16è Torneig de Sant Andreu de la Barca, 2019' },
    src: 'videos/torneo-sant-andreu-2019.mp4',
    poster: 'videos/torneo-sant-andreu-2019.webp',
    porConfirmar: false,
  },
  {
    titulo: { es: 'Kata individual en un pabellón', ca: 'Kata individual en un pavelló' }, // TODO: confirmar
    src: 'videos/examen-kata-individual-2.mp4',
    poster: 'videos/examen-kata-individual-2.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Kata puntuada por los jueces', ca: 'Kata puntuada pels jutges' }, // TODO: confirmar
    src: 'videos/examen-kata-puntuacion-1.mp4',
    poster: 'videos/examen-kata-puntuacion-1.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Kata en grupo en el pabellón', ca: 'Kata en grup al pavelló' }, // TODO: confirmar
    src: 'videos/kata-grupo-pabellon-1.mp4',
    poster: 'videos/kata-grupo-pabellon-1.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Kata individual en un pabellón', ca: 'Kata individual en un pavelló' }, // TODO: confirmar
    src: 'videos/examen-kata-individual-1.mp4',
    poster: 'videos/examen-kata-individual-1.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Kata en grupo en Sant Andreu de la Barca, abril de 2018', ca: 'Kata en grup a Sant Andreu de la Barca, abril de 2018' },
    src: 'videos/kata-grupo-sant-andreu-2018.mp4',
    poster: 'videos/kata-grupo-sant-andreu-2018.webp',
    porConfirmar: false,
  },
];
