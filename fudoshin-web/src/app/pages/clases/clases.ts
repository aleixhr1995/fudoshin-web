import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { Idioma } from '../../core/i18n/idioma';
import { UI } from '../../core/i18n/textos-ui';
import { CLASES, Clase, Disciplina } from '../../core/data/clases';
import { TARIFAS } from '../../core/data/precios';
import { PROFESORES, POR_CONFIRMAR } from '../../core/data/profesores';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-clases',
  imports: [RouterLink, Button, PageHeader],
  templateUrl: './clases.html',
})
export class Clases {
  protected readonly idioma = inject(Idioma);
  protected readonly UI = UI;
  protected readonly clases = CLASES;

  protected readonly t = {
    antetitulo: { es: 'Fudoshin Dojo', ca: 'Fudoshin Dojo' },
    titulo: { es: 'Clases para todas las edades', ca: 'Classes per a totes les edats' },
    texto: {
      es: 'Desde los 4 años hasta adultos, sin importar tu experiencia ni tu forma física.',
      ca: 'Des dels 4 anys fins a adults, sense importar la teva experiència ni la teva forma física.',
    },
    edad: { es: 'Edad', ca: 'Edat' },
    profesor: { es: 'Profesor', ca: 'Professor' },
    precio: { es: 'Precio', ca: 'Preu' },
    desde: { es: 'desde', ca: 'des de' },
    mes: { es: '/mes', ca: '/mes' },
  };

  protected readonly kanji: Record<Disciplina, string> = {
    karate: '空手', kobudo: '古武道', aikido: '合気道',
    defensa: '護身', boxeo: '拳', adolescentes: '心',
  };

  protected profesores(c: Clase): string {
    const lang = this.idioma.actual();
    return PROFESORES.filter(p => c.profesorIds.includes(p.id))
      .map(p => (p.porConfirmar ? POR_CONFIRMAR[lang] : p.nombre)).join(', ');
  }

  protected precio(c: Clase): string {
    const tf = TARIFAS.find(x => x.disciplina === c.disciplina);
    if (!tf) return '—';
    if (tf.nota) return tf.nota[this.idioma.actual()];
    return tf.unaClase !== null ? `${this.t.desde[this.idioma.actual()]} ${tf.unaClase} €${this.t.mes[this.idioma.actual()]}` : '—';
  }
}