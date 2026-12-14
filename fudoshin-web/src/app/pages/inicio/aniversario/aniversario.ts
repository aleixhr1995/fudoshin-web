import { Component, inject } from '@angular/core';
import { Idioma } from '../../../core/i18n/idioma';
import { ANIVERSARIO } from '../../../core/data/aniversario';

@Component({
  selector: 'app-aniversario',
  templateUrl: './aniversario.html',
})
export class Aniversario {
  protected readonly idioma = inject(Idioma);
  protected readonly a = ANIVERSARIO;
  protected readonly anios = ANIVERSARIO.actual - ANIVERSARIO.apertura;

  protected readonly t = {
    proximamente: { es: 'Próximamente', ca: 'Properament' },
  };

  // '2026-06-13' -> '13 de junio de 2026' / '13 de juny de 2026'
  protected formatearFecha(fecha: string): string {
    return new Intl.DateTimeFormat(this.idioma.actual() === 'ca' ? 'ca-ES' : 'es-ES', {
      day: 'numeric', month: 'long', year: 'numeric',
    }).format(new Date(fecha));
  }
}