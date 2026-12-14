import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { Idioma } from '../../../core/i18n/idioma';
import { UI } from '../../../core/i18n/textos-ui';
import { ANIVERSARIO } from '../../../core/data/aniversario';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Button],
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly idioma = inject(Idioma);
  protected readonly UI = UI;
  protected readonly aniversario = ANIVERSARIO;
  protected readonly anios = ANIVERSARIO.actual - ANIVERSARIO.apertura;

  protected readonly t = {
    antetitulo: { es: 'Karate-Do · Gràcia, Barcelona', ca: 'Karate-Do · Gràcia, Barcelona' },
    titulo: { es: 'Mente firme, cuerpo en calma.', ca: 'Ment ferma, cos en calma.' },
  };
}