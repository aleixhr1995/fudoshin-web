import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Idioma } from '../../core/i18n/idioma';
import { FOTOS, VIDEOS } from '../../core/data/galeria';
import { PageHeader } from '../../shared/page-header/page-header';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-galeria',
  imports: [PageHeader, SectionTitle],
  templateUrl: './galeria.html',
})
export class Galeria {
  protected readonly idioma = inject(Idioma);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly fotos = FOTOS;
  protected readonly videos = VIDEOS;

  protected readonly t = {
    antetitulo: { es: 'Fudoshin Dojo', ca: 'Fudoshin Dojo' },
    titulo: { es: 'Galería', ca: 'Galeria' },
    texto: {
      es: 'Diez años de entrenamientos, exámenes y momentos en el dojo.',
      ca: 'Deu anys d\'entrenaments, exàmens i moments al dojo.',
    },
    fotos: { es: 'Fotos', ca: 'Fotos' },
    videos: { es: 'Vídeos', ca: 'Vídeos' },
    momentos: { es: 'Momentos del dojo', ca: 'Moments del dojo' },
    proximamente: { es: 'Próximamente', ca: 'Properament' },
    cerrar: { es: 'Cerrar', ca: 'Tancar' },
    anterior: { es: 'Anterior', ca: 'Anterior' },
    siguiente: { es: 'Siguiente', ca: 'Següent' },
  };

  // Visor de fotos: índice de la foto abierta, o null si está cerrado
  protected readonly abierta = signal<number | null>(null);
  protected readonly fotoActual = computed(() => {
    const i = this.abierta();
    return i === null ? null : this.fotos[i];
  });

  protected abrir(i: number) { this.abierta.set(i); }
  protected cerrar() { this.abierta.set(null); }
  protected mover(paso: number) {
    const i = this.abierta();
    if (i === null) return;
    this.abierta.set((i + paso + this.fotos.length) % this.fotos.length);
  }

  // Teclado: Esc cierra, flechas pasan de foto
  @HostListener('document:keydown', ['$event'])
  protected tecla(e: KeyboardEvent) {
    if (this.abierta() === null) return;
    if (e.key === 'Escape') this.cerrar();
    if (e.key === 'ArrowRight') this.mover(1);
    if (e.key === 'ArrowLeft') this.mover(-1);
  }

  protected urlSegura(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  protected ocultar(evento: Event) {
    (evento.target as HTMLImageElement).style.display = 'none';
  }
}