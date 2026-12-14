import { Component, inject, signal } from '@angular/core';
import { Idioma } from '../../core/i18n/idioma';
import { CATEGORIAS, NOTICIAS, Noticia } from '../../core/data/noticias';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-noticias',
  imports: [PageHeader],
  templateUrl: './noticias.html',
})
export class Noticias {
  protected readonly idioma = inject(Idioma);
  protected readonly categorias = CATEGORIAS;

  // Más recientes primero
  protected readonly noticias = [...NOTICIAS].sort((a, b) => b.fecha.localeCompare(a.fecha));

  protected readonly t = {
    antetitulo: { es: 'Fudoshin Dojo', ca: 'Fudoshin Dojo' },
    titulo: { es: 'Noticias', ca: 'Notícies' },
    texto: { es: 'Lo último que pasa en el dojo.', ca: 'El més recent que passa al dojo.' },
    leerMas: { es: 'Leer más', ca: 'Llegir més' },
    leerMenos: { es: 'Leer menos', ca: 'Llegir menys' },
    vacio: { es: 'Todavía no hay noticias.', ca: 'Encara no hi ha notícies.' },
  };

  // Ids de las noticias desplegadas
  protected readonly abiertas = signal<Set<string>>(new Set());

  protected alternar(id: string) {
    this.abiertas.update(s => {
      const nuevo = new Set(s);
      nuevo.has(id) ? nuevo.delete(id) : nuevo.add(id);
      return nuevo;
    });
  }

  protected fecha(n: Noticia): string {
    const locale = this.idioma.actual() === 'ca' ? 'ca-ES' : 'es-ES';
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' })
      .format(new Date(n.fecha + 'T12:00:00'));
  }
}