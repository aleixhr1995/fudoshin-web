import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Idioma } from '../../../core/i18n/idioma';
import { DIAS, Dia, HORARIO, TipoSesion } from '../../../core/data/horario';
import { GRUPOS_HORARIO } from '../../../core/data/clases';
import { Texto } from '../../../core/i18n/texto';
import { SectionTitle } from '../../../shared/section-title/section-title';

@Component({
  selector: 'app-horario',
  imports: [RouterLink, SectionTitle],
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

  protected readonly dias = DIAS;

  // Abreviaturas para móvil
  protected readonly corto: Record<Dia, Texto> = {
    lunes: { es: 'Lu', ca: 'Dl' },
    martes: { es: 'Ma', ca: 'Dt' },
    miercoles: { es: 'Mi', ca: 'Dc' },
    jueves: { es: 'Ju', ca: 'Dj' },
    viernes: { es: 'Vi', ca: 'Dv' },
    domingo: { es: 'Do', ca: 'Dg' },
  };

  // Empieza en el día de hoy (o lunes si es sábado)
  private readonly diasJs: Dia[] = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'lunes'];
  protected readonly dia = signal<Dia>(this.diasJs[new Date().getDay()]);

  // Sesiones del día elegido, ordenadas por hora
  protected readonly sesiones = computed(() =>
    HORARIO.filter(s => s.dia === this.dia()).sort((a, b) => a.inicio.localeCompare(b.inicio))
  );

  protected edad(grupoId?: string) {
    return GRUPOS_HORARIO.find(g => g.id === grupoId)?.edad[this.idioma.actual()] ?? '';
  }

  protected readonly estilos: Record<TipoSesion, string> = {
    clase: 'border-l-azul bg-papel',
    reservado: 'border-l-linea bg-papel/50 text-texto-suave',
    'sala-abierta': 'border-l-tinta bg-papel',
  };
}