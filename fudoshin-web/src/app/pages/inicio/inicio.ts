import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { DojoLinaje } from './dojo-linaje/dojo-linaje';
import { Aniversario } from './aniversario/aniversario';
import { ClasesResumen } from './clases-resumen/clases-resumen';
import { Horario } from './horario/horario';
import { Profesores } from './profesores/profesores';
import { Goyokun } from './goyokun/goyokun';
import { GaleriaPreview } from './galeria-preview/galeria-preview';
import { Precios } from './precios/precios';
import { Contacto } from './contacto/contacto';
import { Tradicion } from './tradicion/tradicion';

@Component({
  selector: 'app-inicio',
  imports: [Hero, DojoLinaje, Aniversario, ClasesResumen, Horario, Profesores, Tradicion, Goyokun, GaleriaPreview, Precios, Contacto],
  templateUrl: './inicio.html',
})
export class Inicio {}