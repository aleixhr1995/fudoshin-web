import { Component, inject } from '@angular/core';
import { Idioma } from '../../../core/i18n/idioma';
import { Texto } from '../../../core/i18n/texto';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-goyokun',
  imports: [SectionTitle],
  templateUrl: './goyokun.html',
})
export class Goyokun {
  protected readonly idioma = inject(Idioma);

  protected readonly t = {
    antetitulo: { es: 'Goyokun', ca: 'Goyokun' },
    titulo: { es: 'Los cinco juramentos', ca: 'Els cinc juraments' },
    intro: {
      es: 'Al final de cada clase los recitamos juntos. Son la base de lo que aprendemos dentro y fuera del tatami.',
      ca: 'Al final de cada classe els recitem junts. Són la base del que aprenem dins i fora del tatami.',
    },
  };

  protected readonly juramentos: { kanji: string; texto: Texto }[] = [
    { kanji: '一', texto: { es: 'Respetar a los demás.', ca: 'Respectar els altres.' } },
    { kanji: '二', texto: { es: 'Tratar de superarse.', ca: 'Mirar de superar-se.' } },
    { kanji: '三', texto: { es: 'Ser correcto, leal y puntual.', ca: 'Ser correcte, lleial i puntual.' } },
    { kanji: '四', texto: { es: 'Abstenerse de procederes violentos.', ca: "Abstenir-se d'actituds violentes." } },
    { kanji: '五', texto: { es: 'Perfeccionar el carácter y dominarse.', ca: 'Perfeccionar el caràcter i dominar-se.' } },
  ];
}