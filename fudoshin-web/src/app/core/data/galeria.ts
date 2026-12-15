import { Texto } from '../i18n/texto';

export interface Foto { src: string; alt: Texto; }
export interface Video { titulo: Texto; src: string; poster: string; porConfirmar: boolean; }

// Las fotos van en public/img/galeria (mejor en .webp)
export const FOTOS: Foto[] = [
  // Las 6 primeras (las mejores, horizontales) salen en la vista previa de la portada
  { src: 'img/galeria/entrenamiento-playa-mar-2024-1.webp', alt: { es: 'Grupo de karatekas practicando técnicas de pie dentro del mar, junio de 2024', ca: 'Grup de karateques practicant tècniques drets dins del mar, juny de 2024' } },
  { src: 'img/galeria/entrenamiento-playa-2024-1.webp', alt: { es: 'Entrenamiento de kárate en la playa, junio de 2024', ca: 'Entrenament de karate a la platja, juny de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/grupo-juniors-dojo-2022-1.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, junio de 2022', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, juny de 2022' } }, // TODO: confirmar
  { src: 'img/galeria/sant-andreu-abril-2018-1.webp', alt: { es: 'Foto de grupo en Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup a Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/torneo-sant-andreu-2019-1.webp', alt: { es: 'Grupo de alumnos realizando un kata en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Grup d\'alumnes fent un kata al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
  { src: 'img/galeria/competicion-fuji-dojo-2017-1.webp', alt: { es: 'Foto de grupo de karatekas con medallas y trofeos en la Competición Fuji Dojo, diciembre de 2017', ca: 'Foto de grup de karateques amb medalles i trofeus a la Competició Fuji Dojo, desembre de 2017' } },
  // El resto, de más reciente a más antigua
  { src: 'img/galeria/encuentro-social-2024-1.webp', alt: { es: 'Grupo de adultos reunidos en la barra de un local decorado con globos, septiembre de 2024', ca: 'Grup d\'adults reunits a la barra d\'un local decorat amb globus, setembre de 2024' } },
  { src: 'img/galeria/encuentro-en-el-dojo-2024-1.webp', alt: { es: 'Grupo de personas, algunas con kimono, sentadas en círculo en el suelo de madera de una sala, septiembre de 2024', ca: 'Grup de persones, algunes amb quimono, assegudes en cercle a terra de fusta d\'una sala, setembre de 2024' } },
  { src: 'img/galeria/celebracion-cumpleanos-2024-1.webp', alt: { es: 'Celebración de cumpleaños del grupo en un restaurante, septiembre de 2024', ca: 'Celebració d\'aniversari del grup en un restaurant, setembre de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/encuentro-restaurante-2024-1.webp', alt: { es: 'Grupo de adultos charlando en un restaurante decorado con globos, septiembre de 2024', ca: 'Grup d\'adults xerrant en un restaurant decorat amb globus, setembre de 2024' } },
  { src: 'img/galeria/encuentro-restaurante-2024-2.webp', alt: { es: 'Grupo de adultos sentados a la mesa en un restaurante decorado con globos, septiembre de 2024', ca: 'Grup d\'adults asseguts a taula en un restaurant decorat amb globus, setembre de 2024' } },
  { src: 'img/galeria/alumnos-arrodillados-dojo-2024-1.webp', alt: { es: 'Karatekas arrodillados en el suelo de madera del dojo, agosto de 2024', ca: 'Karateques agenollats a terra de fusta del dojo, agost de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/entrenamiento-bo-2024-2.webp', alt: { es: 'Práctica con bo en grupo, agosto de 2024', ca: 'Pràctica amb bo en grup, agost de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/practica-grupo-pabellon-2024-1.webp', alt: { es: 'Grupo de practicantes vestidos de negro realizando técnicas en un pabellón, agosto de 2024', ca: 'Grup de practicants vestits de negre fent tècniques en un pavelló, agost de 2024' } },
  { src: 'img/galeria/revision-papeles-pabellon-2024-1.webp', alt: { es: 'Tres hombres con kimono negro revisando unos papeles en un pabellón, agosto de 2024', ca: 'Tres homes amb quimono negre revisant uns papers en un pavelló, agost de 2024' } },
  { src: 'img/galeria/entrenamiento-bo-2024-5.webp', alt: { es: 'Instructor practicando con bo, agosto de 2024', ca: 'Instructor practicant amb bo, agost de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/foto-grupo-dojo-2024-1.webp', alt: { es: 'Foto de grupo de alumnos con sus diplomas en el dojo, agosto de 2024', ca: 'Foto de grup d\'alumnes amb els seus diplomes al dojo, agost de 2024' } },
  { src: 'img/galeria/foto-grupo-dojo-2024-2.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, agosto de 2024', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, agost de 2024' } },
  { src: 'img/galeria/merienda-ninos-2024-1.webp', alt: { es: 'Merienda de los alumnos infantiles en el dojo, junio de 2024', ca: 'Berenar dels alumnes infantils al dojo, juny de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/entrenamiento-playa-2024-2.webp', alt: { es: 'Práctica de kárate en la playa, junio de 2024', ca: 'Pràctica de karate a la platja, juny de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/practica-dojo-2024-1.webp', alt: { es: 'Alumna realizando una técnica en el dojo, junio de 2024', ca: 'Alumna fent una tècnica al dojo, juny de 2024' } },
  { src: 'img/galeria/practica-dojo-2024-2.webp', alt: { es: 'Dos alumnas practicando frente a frente en el dojo, junio de 2024', ca: 'Dues alumnes practicant l\'una davant de l\'altra al dojo, juny de 2024' } },
  { src: 'img/galeria/practica-dojo-2024-3.webp', alt: { es: 'Alumna realizando una técnica en el dojo, junio de 2024', ca: 'Alumna fent una tècnica al dojo, juny de 2024' } },
  { src: 'img/galeria/practica-dojo-2024-4.webp', alt: { es: 'Dos alumnos practicando frente a frente en el dojo, junio de 2024', ca: 'Dos alumnes practicant l\'un davant de l\'altre al dojo, juny de 2024' } },
  { src: 'img/galeria/entrenamiento-infantil-guantes-2024-1.webp', alt: { es: 'Niño entrenando con guantes de boxeo en una sala, febrero de 2024', ca: 'Nen entrenant amb guants de boxa en una sala, febrer de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/foto-grupo-navidad-2024-1.webp', alt: { es: 'Foto de grupo de los alumnos infantiles con gorros de Papá Noel, enero de 2024', ca: 'Foto de grup dels alumnes infantils amb barrets de Pare Noel, gener de 2024' } }, // TODO: confirmar
  { src: 'img/galeria/carnaval-dojo-2023-1.webp', alt: { es: 'Fiesta de carnaval con disfraces en el dojo, febrero de 2023', ca: 'Festa de carnaval amb disfresses al dojo, febrer de 2023' } }, // TODO: confirmar
  { src: 'img/galeria/foto-grupo-dojo-2022-1.webp', alt: { es: 'Foto de grupo de alumnos y profesores en el dojo, julio de 2022', ca: 'Foto de grup d\'alumnes i professors al dojo, juliol de 2022' } }, // TODO: confirmar
  { src: 'img/galeria/alumnas-diplomas-2022-1.webp', alt: { es: 'Cuatro alumnas con sus diplomas en el dojo, julio de 2022', ca: 'Quatre alumnes amb els seus diplomes al dojo, juliol de 2022' } }, // TODO: confirmar
  { src: 'img/galeria/entrega-diploma-2022-1.webp', alt: { es: 'Profesor junto a una alumna que muestra su diploma en el dojo, julio de 2022', ca: 'Professor al costat d\'una alumna que mostra el seu diploma al dojo, juliol de 2022' } },
  { src: 'img/galeria/entrenamiento-infantil-paos-2022-1.webp', alt: { es: 'Niños golpeando paos que sujetan sus compañeros, con aros en el suelo del dojo, marzo de 2022', ca: 'Infants colpejant paos que subjecten els seus companys, amb cèrcols a terra del dojo, març de 2022' } },
  { src: 'img/galeria/entrenamiento-infantil-aros-2022-2.webp', alt: { es: 'Niños inclinados dentro de aros colocados en el suelo del dojo, marzo de 2022', ca: 'Infants inclinats dins de cèrcols col·locats a terra del dojo, març de 2022' } },
  { src: 'img/galeria/fiesta-infantil-dojo-2022-1.webp', alt: { es: 'Grupo de alumnos infantiles disfrazados y con mascarilla posando en el dojo, febrero de 2022', ca: 'Grup d\'alumnes infantils disfressats i amb mascareta posant al dojo, febrer de 2022' } },
  { src: 'img/galeria/fiesta-infantil-dojo-2022-2.webp', alt: { es: 'Grupo de alumnos infantiles y adultos disfrazados posando en el dojo, febrero de 2022', ca: 'Grup d\'alumnes infantils i adults disfressats posant al dojo, febrer de 2022' } },
  { src: 'img/galeria/fiesta-infantil-dojo-2022-3.webp', alt: { es: 'Grupo de alumnos infantiles disfrazados posando en el dojo, febrero de 2022', ca: 'Grup d\'alumnes infantils disfressats posant al dojo, febrer de 2022' } },
  { src: 'img/galeria/grupo-juniors-dojo-2022-2.webp', alt: { es: 'Foto de grupo de alumnos infantiles y su profesor con diplomas en el dojo, 2022', ca: 'Foto de grup d\'alumnes infantils i el seu professor amb diplomes al dojo, 2022' } }, // TODO: confirmar
  { src: 'img/galeria/clase-infantil-2021-1.webp', alt: { es: 'Niños tumbados sobre el tatami con mascarilla, abril de 2021', ca: 'Infants estirats sobre el tatami amb mascareta, abril de 2021' } }, // TODO: confirmar
  { src: 'img/galeria/clase-infantil-2021-2.webp', alt: { es: 'Niños en fila posando con los puños levantados sobre el tatami, abril de 2021', ca: 'Infants en fila posant amb els punys aixecats sobre el tatami, abril de 2021' } },
  { src: 'img/galeria/clase-juvenil-2021-1.webp', alt: { es: 'Foto de grupo de alumnas jóvenes en el dojo, abril de 2021', ca: 'Foto de grup d\'alumnes joves al dojo, abril de 2021' } }, // TODO: confirmar
  { src: 'img/galeria/clase-infantil-2021-3.webp', alt: { es: 'Niños tumbados sobre el tatami con mascarilla, marzo de 2021', ca: 'Infants estirats sobre el tatami amb mascareta, març de 2021' } }, // TODO: confirmar
  { src: 'img/galeria/foto-grupo-dojo-2020-1.webp', alt: { es: 'Foto de grupo de alumnos y profesores en el dojo, julio de 2020', ca: 'Foto de grup d\'alumnes i professors al dojo, juliol de 2020' } }, // TODO: confirmar
  { src: 'img/galeria/celebracion-alumnos-2020-1.webp', alt: { es: 'Dos alumnos celebrando con los brazos en alto, julio de 2020', ca: 'Dos alumnes celebrant amb els braços enlaire, juliol de 2020' } }, // TODO: confirmar
  { src: 'img/galeria/entrega-cinturon-2020-1.webp', alt: { es: 'Dos karatekas sujetando un cinturón naranja en el dojo, julio de 2020', ca: 'Dos karateques subjectant un cinturó taronja al dojo, juliol de 2020' } }, // TODO: confirmar
  { src: 'img/galeria/foto-grupo-dojo-2020-2.webp', alt: { es: 'Foto de grupo de alumnos posando en el dojo, julio de 2020', ca: 'Foto de grup d\'alumnes posant al dojo, juliol de 2020' } }, // TODO: confirmar
  { src: 'img/galeria/entrega-diplomas-2019-1.webp', alt: { es: 'Dos karatekas con sus diplomas, julio de 2019', ca: 'Dos karateques amb els seus diplomes, juliol de 2019' } }, // TODO: confirmar
  { src: 'img/galeria/torneo-sant-andreu-2019-2.webp', alt: { es: 'Participantes formados de espaldas en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Participants formats d\'esquena al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
  { src: 'img/galeria/torneo-sant-andreu-2019-3.webp', alt: { es: 'Grupo de participantes realizando un kata en el pabellón del 16.º Torneo de Sant Andreu de la Barca, 2019', ca: 'Grup de participants fent un kata al pavelló del 16è Torneig de Sant Andreu de la Barca, 2019' } },
  { src: 'img/galeria/examen-grados-1.webp', alt: { es: 'Examen de grados: el profesor ajusta el cinturón a un alumno', ca: 'Examen de graus: el professor ajusta el cinturó a un alumne' } },
  { src: 'img/galeria/examen-grados-2.webp', alt: { es: 'Examen de grados: alumna junto a su profesor', ca: 'Examen de graus: alumna al costat del seu professor' } },
  { src: 'img/galeria/examen-grados-3.webp', alt: { es: 'Examen de grados: alumna junto a su profesor', ca: 'Examen de graus: alumna al costat del seu professor' } },
  { src: 'img/galeria/examen-grados-4.webp', alt: { es: 'Examen de grados: alumno junto a su profesor', ca: 'Examen de graus: alumne al costat del seu professor' } },
  { src: 'img/galeria/examen-grados-5.webp', alt: { es: 'Examen de grados: celebración del grupo tras el examen', ca: 'Examen de graus: celebració del grup després de l\'examen' } },
  { src: 'img/galeria/sant-andreu-abril-2018-2.webp', alt: { es: 'Foto de grupo con la pancarta del dojo y trofeos en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup amb la pancarta del dojo i trofeus al pavelló de Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/sant-andreu-abril-2018-3.webp', alt: { es: 'Foto de grupo en Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup a Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/sant-andreu-abril-2018-4.webp', alt: { es: 'Foto de grupo con la pancarta del dojo y trofeos en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Foto de grup amb la pancarta del dojo i trofeus al pavelló de Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/sant-andreu-abril-2018-5.webp', alt: { es: 'Tres alumnas con trofeos posando junto a varios adultos en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Tres alumnes amb trofeus posant al costat de diversos adults al pavelló de Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/sant-andreu-abril-2018-6.webp', alt: { es: 'Alumnos sentados en el pabellón de Sant Andreu de la Barca, abril de 2018', ca: 'Alumnes asseguts al pavelló de Sant Andreu de la Barca, abril de 2018' } },
  { src: 'img/galeria/competicion-fuji-dojo-2017-2.webp', alt: { es: 'Foto de grupo de karatekas arrodillados con trofeos en la Competición Fuji Dojo, diciembre de 2017', ca: 'Foto de grup de karateques agenollats amb trofeus a la Competició Fuji Dojo, desembre de 2017' } },
  { src: 'img/galeria/pancarta-competiciones-1.webp', alt: { es: 'El equipo del dojo con la nueva pancarta para las competiciones', ca: 'L\'equip del dojo amb la nova pancarta per a les competicions' } },
  { src: 'img/galeria/defensa-personal-2017-1.webp', alt: { es: 'Foto de grupo de los participantes del curso de defensa personal en el dojo, octubre de 2017', ca: 'Foto de grup dels participants del curs de defensa personal al dojo, octubre de 2017' } },
  { src: 'img/galeria/defensa-personal-2017-2.webp', alt: { es: 'Curso de defensa personal: práctica en el dojo, octubre de 2017', ca: 'Curs de defensa personal: pràctica al dojo, octubre de 2017' } },
  { src: 'img/galeria/defensa-personal-2017-3.webp', alt: { es: 'Curso de defensa personal: práctica con protecciones, octubre de 2017', ca: 'Curs de defensa personal: pràctica amb proteccions, octubre de 2017' } },
  { src: 'img/galeria/pancarta-competiciones-2.webp', alt: { es: 'El equipo del dojo posando con la pancarta de Fudoshin Dojo', ca: 'L\'equip del dojo posant amb la pancarta de Fudoshin Dojo' } }, // TODO: confirmar
  { src: 'img/galeria/alumno-kata-dojo-1.webp', alt: { es: 'Alumno con cinturón amarillo realizando una técnica en el dojo', ca: 'Alumne amb cinturó groc fent una tècnica al dojo' } }, // TODO: confirmar
  { src: 'img/galeria/foto-grupo-gimnasio-1.webp', alt: { es: 'Foto de grupo de alumnos en un gimnasio', ca: 'Foto de grup d\'alumnes en un gimnàs' } }, // TODO: confirmar
  { src: 'img/galeria/karateka-acompanante-1.webp', alt: { es: 'Karateka con kimono posando junto a un hombre en una sala', ca: 'Karateka amb quimono posant al costat d\'un home en una sala' } }, // TODO: confirmar
  { src: 'img/galeria/curso-defensa-personal-1.webp', alt: { es: 'Curso de defensa personal: dos personas practicando un agarre de muñeca', ca: 'Curs de defensa personal: dues persones practicant una agafada de canell' } }, // TODO: confirmar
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
    titulo: { es: 'Kata individual ante el tribunal', ca: 'Kata individual davant del tribunal' }, // TODO: confirmar
    src: 'videos/examen-kata-individual-2.mp4',
    poster: 'videos/examen-kata-individual-2.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Kata ante el tribunal con puntuación', ca: 'Kata davant del tribunal amb puntuació' }, // TODO: confirmar
    src: 'videos/examen-kata-puntuacion-1.mp4',
    poster: 'videos/examen-kata-puntuacion-1.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Calentamiento en grupo en el pabellón', ca: 'Escalfament en grup al pavelló' }, // TODO: confirmar
    src: 'videos/kata-grupo-pabellon-1.mp4',
    poster: 'videos/kata-grupo-pabellon-1.webp',
    porConfirmar: true,
  },
  {
    titulo: { es: 'Kata individual ante el tribunal', ca: 'Kata individual davant del tribunal' }, // TODO: confirmar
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
