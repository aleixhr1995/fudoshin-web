import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { Idioma } from '../../core/i18n/idioma';
import { ALBUMES, Album, CATEGORIAS_ALBUM, CategoriaAlbum, VIDEOS } from '../../core/data/galeria';
import { PageHeader } from '../../shared/page-header/page-header';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-galeria',
  imports: [PageHeader, SectionTitle],
  templateUrl: './galeria.html',
})
export class Galeria {
  protected readonly idioma = inject(Idioma);

  protected readonly videos = VIDEOS;
  protected readonly CATEGORIAS = CATEGORIAS_ALBUM;
  protected readonly categorias = Object.keys(CATEGORIAS_ALBUM) as CategoriaAlbum[];

  protected readonly t = {
    antetitulo: { es: 'Fudoshin Dojo', ca: 'Fudoshin Dojo' },
    titulo: { es: 'Galería', ca: 'Galeria' },
    texto: {
      es: 'Diez años de entrenamientos, exámenes y momentos en el dojo.',
      ca: 'Deu anys d\'entrenaments, exàmens i moments al dojo.',
    },
    fotos: { es: 'Fotos', ca: 'Fotos' },
    momentos: { es: 'Nuestra historia', ca: 'La nostra història' },
    todos: { es: 'Todos', ca: 'Tots' },
    album: { es: 'álbum', ca: 'àlbum' },
    albumes: { es: 'álbumes', ca: 'àlbums' },
    nFoto: { es: 'foto', ca: 'foto' },
    nFotos: { es: 'fotos', ca: 'fotos' },
    videos: { es: 'Vídeos', ca: 'Vídeos' },
    entrenos: { es: 'Katas y competiciones', ca: 'Katas i competicions' },
    cerrar: { es: 'Cerrar', ca: 'Tancar' },
    anterior: { es: 'Anterior', ca: 'Anterior' },
    siguiente: { es: 'Siguiente', ca: 'Següent' },
  };

  // Filtro por tipo de álbum (null = todos)
  protected readonly filtro = signal<CategoriaAlbum | null>(null);

  protected readonly chipActivo = 'border-azul bg-azul text-papel';
  protected readonly chipInactivo = 'border-linea bg-papel text-tinta hover:border-azul hover:text-azul';

  // Álbumes agrupados por año, del más reciente al más antiguo
  protected readonly anios = computed(() => {
    const f = this.filtro();
    const grupos = new Map<string, Album[]>();
    for (const a of ALBUMES.filter(a => !f || a.categoria === f)) {
      const anio = a.fecha.slice(0, 4);
      grupos.set(anio, [...(grupos.get(anio) ?? []), a]);
    }
    return [...grupos.entries()]
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([anio, albumes]) => ({ anio, albumes }));
  });

  // Visor: álbum abierto y foto actual dentro de ese álbum
  protected readonly albumAbierto = signal<Album | null>(null);
  protected readonly indice = signal(0);
  protected readonly fotoActual = computed(() => this.albumAbierto()?.fotos[this.indice()] ?? null);

  protected abrir(a: Album) {
    this.albumAbierto.set(a);
    this.indice.set(0);
  }
  protected cerrar() { this.albumAbierto.set(null); }
  protected mover(paso: number) {
    const a = this.albumAbierto();
    if (!a) return;
    this.indice.set((this.indice() + paso + a.fotos.length) % a.fotos.length);
  }

  // Teclado: Esc cierra, flechas pasan de foto
  @HostListener('document:keydown', ['$event'])
  protected tecla(e: KeyboardEvent) {
    if (!this.albumAbierto()) return;
    if (e.key === 'Escape') this.cerrar();
    if (e.key === 'ArrowRight') this.mover(1);
    if (e.key === 'ArrowLeft') this.mover(-1);
  }

  // Mes del álbum en el idioma de la página ('diciembre', 'desembre'...)
  protected mes(a: Album): string {
    if (a.fecha.length < 7) return '';
    const [y, m] = a.fecha.split('-').map(Number);
    const locale = this.idioma.actual() === 'ca' ? 'ca-ES' : 'es-ES';
    return new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(y, m - 1, 1));
  }
}