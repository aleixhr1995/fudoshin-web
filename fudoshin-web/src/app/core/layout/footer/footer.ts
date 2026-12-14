import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Idioma } from '../../i18n/idioma';
import { UI } from '../../i18n/textos-ui';
import { CONTACTO } from '../../data/contacto';
import { ANIVERSARIO } from '../../data/aniversario';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly idioma = inject(Idioma);
  protected readonly UI = UI;
  protected readonly c = CONTACTO;
  protected readonly aniversario = ANIVERSARIO;
  protected readonly anio = new Date().getFullYear();

  protected readonly t = {
    lema: { es: 'Karate-Do tradicional en el corazón de Gràcia.', ca: 'Karate-Do tradicional al cor de Gràcia.' },
    navegar: { es: 'Navegar', ca: 'Navegar' },
    contacto: { es: 'Contacto', ca: 'Contacte' },
    siguenos: { es: 'Síguenos', ca: 'Segueix-nos' },
    comoLlegar: { es: 'Cómo llegar', ca: 'Com arribar-hi' },
    derechos: { es: 'Todos los derechos reservados.', ca: 'Tots els drets reservats.' },
  };

  protected readonly enlaces = [
    { texto: UI.clases, ruta: 'clases' },
    { texto: UI.horarios, ruta: 'horarios' },
    { texto: UI.galeria, ruta: 'galeria' },
    { texto: UI.noticias, ruta: 'noticias' },
  ];
}