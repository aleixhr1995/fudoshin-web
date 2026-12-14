import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { Drawer } from '@openng/optimus-ui/drawer';
import { SelectButton } from '@openng/optimus-ui/selectbutton';
import { Idioma } from '../../i18n/idioma';
import { Lang } from '../../i18n/texto';
import { UI } from '../../i18n/textos-ui';

@Component({
  selector: 'app-header',
  imports: [FormsModule, RouterLink, RouterLinkActive, Button, Drawer, SelectButton],
  templateUrl: './header.html',
})
export class Header {
  protected readonly idioma = inject(Idioma);
  private readonly router = inject(Router);
  protected readonly UI = UI;
  protected readonly menuAbierto = signal(false);

  protected readonly enlaces = [
    { texto: UI.inicio, ruta: '' },
    { texto: UI.clases, ruta: 'clases' },
    { texto: UI.horarios, ruta: 'horarios' },
    { texto: UI.galeria, ruta: 'galeria' },
    { texto: UI.noticias, ruta: 'noticias' },
  ];

  protected readonly opcionesIdioma = [
    { label: 'ES', value: 'es' },
    { label: 'CA', value: 'ca' },
  ];

  cambiarIdioma(lang: Lang) {
    // cambia solo /es o /ca y conserva la página y el ancla
    this.router.navigateByUrl(this.router.url.replace(/^\/(es|ca)/, '/' + lang));
  }
}