import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { Idioma } from '../../../core/i18n/idioma';
import { UI } from '../../../core/i18n/textos-ui';
import { CLASE_PRUEBA_GRATIS, MATRICULA, TARIFAS, TARIFA_PLANA } from '../../../core/data/precios';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-precios',
  imports: [RouterLink, Button, SectionTitle],
  templateUrl: './precios.html',
})
export class Precios {
  protected readonly idioma = inject(Idioma);
  protected readonly UI = UI;
  protected readonly tarifas = TARIFAS;
  protected readonly TARIFA_PLANA = TARIFA_PLANA;
  protected readonly MATRICULA = MATRICULA;
  protected readonly CLASE_PRUEBA_GRATIS = CLASE_PRUEBA_GRATIS;

  protected readonly t = {
    antetitulo: { es: 'Precios', ca: 'Preus' },
    titulo: { es: 'Cuotas claras, sin sorpresas', ca: 'Quotes clares, sense sorpreses' },
    actividad: { es: 'Actividad', ca: 'Activitat' },
    unaClase: { es: '1 clase / semana', ca: '1 classe / setmana' },
    dosClases: { es: '2 clases / semana', ca: '2 classes / setmana' },
    mes: { es: '/mes', ca: '/mes' },
    plana: { es: 'Tarifa plana', ca: 'Tarifa plana' },
    planaTexto: { es: 'Clases ilimitadas de cualquier actividad.', ca: 'Classes il·limitades de qualsevol activitat.' },
    recomendada: { es: 'La más completa', ca: 'La més completa' },
    matricula: { es: 'Matrícula', ca: 'Matrícula' },
    prueba: { es: 'Primera clase gratis, sin compromiso.', ca: 'Primera classe gratis, sense compromís.' },
  };
}