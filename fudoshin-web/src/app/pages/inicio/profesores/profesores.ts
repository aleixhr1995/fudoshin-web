import { Component, inject, signal } from '@angular/core';
import { Idioma } from '../../../core/i18n/idioma';
import { Texto } from '../../../core/i18n/texto';
import { Disciplina } from '../../../core/data/clases';
import { PROFESORES, POR_CONFIRMAR, Profesor } from '../../../core/data/profesores';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-profesores',
  imports: [SectionTitle],
  templateUrl: './profesores.html',
})
export class Profesores {
  protected readonly idioma = inject(Idioma);
  protected readonly profesores = PROFESORES;
  protected readonly POR_CONFIRMAR = POR_CONFIRMAR;

  protected readonly t = {
    antetitulo: { es: 'Profesores', ca: 'Professors' },
    titulo: { es: 'Quién te acompaña en el tatami', ca: "Qui t'acompanya al tatami" },
  };

  protected readonly disciplinas: Record<Disciplina, Texto> = {
    karate: { es: 'Karate', ca: 'Karate' },
    kobudo: { es: 'Kobudo', ca: 'Kobudo' },
    aikido: { es: 'Aikido', ca: 'Aikido' },
    defensa: { es: 'Defensa personal', ca: 'Defensa personal' },
    boxeo: { es: 'Boxeo', ca: 'Boxa' },
    adolescentes: { es: '100% Adolescents', ca: '100% Adolescents' },
  };

  protected iniciales(p: Profesor): string {
    if (p.porConfirmar) return '?';
    return p.nombre.split(' ').map(n => n[0]).slice(0, 2).join('');
  }

  protected readonly sinFoto = signal<Set<string>>(new Set());

  protected fotoFallida(id: string) {
    this.sinFoto.update(s => new Set(s).add(id));
  }
}