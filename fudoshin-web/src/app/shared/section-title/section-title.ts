import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  templateUrl: './section-title.html',
  host: { class: 'block' },
})
export class SectionTitle {
  readonly antetitulo = input<string>('');
  readonly titulo = input.required<string>();
  readonly centrado = input(false);
  readonly oscuro = input(false); // para secciones con fondo tinta
}