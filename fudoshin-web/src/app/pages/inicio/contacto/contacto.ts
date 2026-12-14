import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Button } from '@openng/optimus-ui/button';
import { Idioma } from '../../../core/i18n/idioma';
import { CONTACTO } from '../../../core/data/contacto';
import { SectionTitle } from '../../../shared/section-title/section-title';
import { FormularioContacto } from '../../../shared/formulario-contacto/formulario-contacto';

@Component({
  selector: 'app-contacto',
    imports: [Button, SectionTitle, FormularioContacto],
  templateUrl: './contacto.html',
})
export class Contacto {
  protected readonly idioma = inject(Idioma);
  protected readonly c = CONTACTO;

  // Mapa de Google incrustado (Angular exige marcar la URL como segura para un iframe)
  protected readonly mapa = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps?q=' + encodeURIComponent("Carrer Torrent de l'Olla 216, 08012 Barcelona") + '&output=embed'
  );

  protected readonly whatsapp = 'https://wa.me/34689995796'; // TODO: confirmar que el 689 tiene WhatsApp

  protected readonly t = {
    antetitulo: { es: 'Contacto', ca: 'Contacte' },
    titulo: { es: 'Ven a probar una clase', ca: 'Vine a provar una classe' },
    direccion: { es: 'Dirección', ca: 'Adreça' },
    telefonos: { es: 'Teléfonos', ca: 'Telèfons' },
    email: { es: 'Email', ca: 'Correu' },
    whatsapp: { es: 'Escríbenos por WhatsApp', ca: 'Escriu-nos per WhatsApp' },
    llamar: { es: 'Llamar', ca: 'Trucar' },
    mapa: { es: 'Mapa de ubicación del dojo', ca: 'Mapa de la ubicació del dojo' },
  };
}