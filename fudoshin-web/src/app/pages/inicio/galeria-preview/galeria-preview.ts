import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Idioma } from '../../../core/i18n/idioma';
import { FOTOS } from '../../../core/data/galeria';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-galeria-preview',
  imports: [RouterLink, SectionTitle],
  templateUrl: './galeria-preview.html',
})
export class GaleriaPreview {
  protected readonly idioma = inject(Idioma);
  protected readonly fotos = FOTOS.slice(0, 6); // solo las 6 primeras en la portada

  protected readonly t = {
    antetitulo: { es: 'Galería', ca: 'Galeria' },
    titulo: { es: 'La vida en el dojo', ca: 'La vida al dojo' },
    verGaleria: { es: 'Ver galería completa', ca: 'Veure galeria completa' },
  };

  // Si una foto no existe todavía, se oculta y se ve el fondo con el kanji
  protected ocultar(evento: Event) {
    (evento.target as HTMLImageElement).style.display = 'none';
  }
}