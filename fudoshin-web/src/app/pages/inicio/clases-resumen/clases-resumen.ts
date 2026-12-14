import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Idioma } from '../../../core/i18n/idioma';
import { UI } from '../../../core/i18n/textos-ui';
import { CLASES, Disciplina } from '../../../core/data/clases';
import { PROFESORES, POR_CONFIRMAR } from '../../../core/data/profesores';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-clases-resumen',
  imports: [RouterLink, SectionTitle],
  templateUrl: './clases-resumen.html',
})
export class ClasesResumen {
  protected readonly idioma = inject(Idioma);
  protected readonly UI = UI;
  protected readonly clases = CLASES;

  protected readonly t = {
    antetitulo: { es: 'Clases', ca: 'Classes' },
    titulo: { es: 'Un camino para cada edad', ca: 'Un camí per a cada edat' },
    verTodas: { es: 'Ver todas las clases', ca: 'Veure totes les classes' },
    saberMas: { es: 'Saber más', ca: 'Saber-ne més' },
  };

  // Kanji decorativo por disciplina
  protected readonly kanji: Record<Disciplina, string> = {
    karate: '空手',
    kobudo: '古武道',
    aikido: '合気道',
    defensa: '護身',
    boxeo: '拳',
    adolescentes: '心',
  };

  protected profesores(ids: string[]): string {
    const lang = this.idioma.actual();
    return PROFESORES.filter((p) => ids.includes(p.id))
      .map((p) => (p.porConfirmar ? POR_CONFIRMAR[lang] : p.nombre))
      .join(', ');
  }
}
