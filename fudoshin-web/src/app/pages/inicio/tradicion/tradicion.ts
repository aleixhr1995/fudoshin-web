import { Component, inject } from '@angular/core';
import { Idioma } from '../../../core/i18n/idioma';
import { Texto } from '../../../core/i18n/texto';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { Aparecer } from '../../../shared/aparecer';

interface Pilar {
  kanji: string;
  romaji: string;
  significado: Texto;
  titulo: Texto;
  texto: Texto;
}

@Component({
  selector: 'app-tradicion',
  imports: [SectionTitle, Aparecer],
  templateUrl: './tradicion.html',
})
export class Tradicion {
  protected readonly idioma = inject(Idioma);

  protected readonly t = {
    antetitulo: { es: 'Tradición', ca: 'Tradició' },
    titulo: { es: 'Más que un deporte, un camino', ca: 'Més que un esport, un camí' },
    intro: {
      es: 'El karate-dō nace en Okinawa y llega a Japón como un arte que forma el cuerpo y el carácter. Estos son los valores que intentamos transmitir en cada clase.',
      ca: "El karate-dō neix a Okinawa i arriba al Japó com un art que forma el cos i el caràcter. Aquests són els valors que intentem transmetre a cada classe.",
    },
    cita: {
      es: 'El karate empieza y termina con el saludo.',
      ca: 'El karate comença i acaba amb la salutació.',
    },
    autor: { es: 'Gichin Funakoshi, primer precepto del Niju Kun', ca: 'Gichin Funakoshi, primer precepte del Niju Kun' },
  };

  protected readonly pilares: Pilar[] = [
    {
      kanji: '不動心',
      romaji: 'Fudōshin',
      significado: { es: 'Mente inamovible', ca: 'Ment inamovible' },
      titulo: { es: 'El nombre de nuestro dojo', ca: 'El nom del nostre dojo' },
      texto: {
        es: 'Es el espíritu que no se altera ante la presión, el miedo o la provocación. Una mente firme y serena, que permite actuar con claridad dentro y fuera del tatami.',
        ca: "És l'esperit que no s'altera davant la pressió, la por o la provocació. Una ment ferma i serena, que permet actuar amb claredat dins i fora del tatami.",
      },
    },
    {
      kanji: '礼',
      romaji: 'Rei',
      significado: { es: 'Respeto y cortesía', ca: 'Respecte i cortesia' },
      titulo: { es: 'La etiqueta del dojo', ca: "L'etiqueta del dojo" },
      texto: {
        es: 'Saludamos al entrar y salir del dojo y del tatami, y al compañero antes y después de practicar. Puntualidad, karategi limpio y respeto por el lugar y por quienes entrenan con nosotros.',
        ca: "Saludem en entrar i sortir del dojo i del tatami, i el company abans i després de practicar. Puntualitat, karategi net i respecte pel lloc i per qui entrena amb nosaltres.",
      },
    },
    {
      kanji: '帯',
      romaji: 'Obi',
      significado: { es: 'El cinturón', ca: 'El cinturó' },
      titulo: { es: 'El camino del cinturón', ca: 'El camí del cinturó' },
      texto: {
        es: 'Cada color refleja años de constancia, no solo técnica. El cinturón negro no es el final: en japonés se llama shodan, «primer nivel», porque es donde empieza el aprendizaje de verdad.',
        ca: "Cada color reflecteix anys de constància, no només tècnica. El cinturó negre no és el final: en japonès s'anomena shodan, «primer nivell», perquè és on comença l'aprenentatge de debò.",
      },
    },
    {
      kanji: '道',
      romaji: 'Dō',
      significado: { es: 'El camino', ca: 'El camí' },
      titulo: { es: 'Una práctica para toda la vida', ca: 'Una pràctica per a tota la vida' },
      texto: {
        es: 'Karate-dō significa «el camino de la mano vacía». No se trata de ganar a otros, sino de superarse uno mismo día a día, con humildad y esfuerzo.',
        ca: "Karate-dō significa «el camí de la mà buida». No es tracta de guanyar els altres, sinó de superar-se un mateix dia a dia, amb humilitat i esforç.",
      },
    },
  ];
}