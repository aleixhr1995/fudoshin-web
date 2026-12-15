import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SelectButton } from '@openng/optimus-ui/selectbutton';
import { Idioma } from '../../../core/i18n/idioma';
import { DIAS, Dia, HORARIO, TipoSesion } from '../../../core/data/horario';
import { GRUPOS_HORARIO } from '../../../core/data/clases';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-horario',
  imports: [FormsModule, RouterLink, SelectButton, SectionTitle],
  templateUrl: './horario.html',
})
export class Horario {
  protected readonly idioma = inject(Idioma);

  protected readonly t = {
    antetitulo: { es: 'Horario', ca: 'Horari' },
    titulo: { es: 'Encuentra tu clase', ca: 'Troba la teva classe' },
    verCompleto: { es: 'Ver horario completo', ca: 'Veure horari complet' },
    sinClases: { es: 'Hoy no hay clases.', ca: 'Avui no hi ha classes.' },
  };

  // Empieza en el día de hoy (o lunes si es sábado)
  private readonly diasJs: Dia[] = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'lunes'];
  protected readonly dia = signal<Dia>(this.diasJs[new Date().getDay()]);

  // Opciones del selector, en el idioma actual (L, M, X... en móvil se ven cortas)
  protected readonly opciones = computed(() =>
    DIAS.map(d => ({ label: d.nombre[this.idioma.actual()], value: d.id }))
  );

  // Sesiones del día elegido, ordenadas por hora
  protected readonly sesiones = computed(() =>
    HORARIO.filter(s => s.dia === this.dia()).sort((a, b) => a.inicio.localeCompare(b.inicio))
  );

  protected edad(grupoId?: string) {
    return GRUPOS_HORARIO.find(g => g.id === grupoId)?.edad[this.idioma.actual()] ?? '';
  }

  protected readonly estilos: Record<TipoSesion, string> = {
    clase: 'border-l-azul bg-white shadow-sm',
    reservado: 'border-l-linea bg-white/50 text-texto-suave',
    'sala-abierta': 'border-l-tinta bg-white shadow-sm',
  };
}