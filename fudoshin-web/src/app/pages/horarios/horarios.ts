import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { Idioma } from '../../core/i18n/idioma';
import { UI } from '../../core/i18n/textos-ui';
import { DIAS, Dia, HORARIO, Sesion, TipoSesion } from '../../core/data/horario';
import { GRUPOS_HORARIO } from '../../core/data/clases';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-horarios',
  imports: [RouterLink, Button, PageHeader],
  templateUrl: './horarios.html',
})
export class Horarios {
  protected readonly idioma = inject(Idioma);
  protected readonly UI = UI;
  protected readonly dias = DIAS;

  protected readonly t = {
    antetitulo: { es: 'Fudoshin Dojo', ca: 'Fudoshin Dojo' },
    titulo: { es: 'Horario semanal', ca: 'Horari setmanal' },
    texto: {
      es: 'Todas las clases de la semana. Ven a probar una clase gratis el día que mejor te vaya.',
      ca: 'Totes les classes de la setmana. Vine a provar una classe gratis el dia que millor et vagi.',
    },
    hora: { es: 'Hora', ca: 'Hora' },
    sinClases: { es: 'Sin clases', ca: 'Sense classes' },
    leyenda: {
      clase: { es: 'Clase', ca: 'Classe' },
      reservado: { es: 'Espacio reservado', ca: 'Espai reservat' },
      'sala-abierta': { es: 'Sala abierta', ca: 'Sala oberta' },
    },
    nota: {
      es: 'El sábado el dojo está cerrado. El horario puede cambiar en festivos.',
      ca: 'El dissabte el dojo està tancat. L\'horari pot canviar els festius.',
    },
  };

  protected readonly tipos: TipoSesion[] = ['clase', 'reservado', 'sala-abierta'];

  protected readonly estilos: Record<TipoSesion, string> = {
    clase: 'border-l-azul bg-azul-claro',
    reservado: 'border-l-linea bg-niebla text-texto-suave',
    'sala-abierta': 'border-l-tinta bg-white shadow-sm',
  };

  protected readonly colorLeyenda: Record<TipoSesion, string> = {
    clase: 'bg-azul',
    reservado: 'bg-linea',
    'sala-abierta': 'bg-tinta',
  };

  // Franjas horarias distintas, ordenadas (filas de la tabla)
  protected readonly franjas = [...new Set(HORARIO.map(s => `${s.inicio}–${s.fin}`))]
    .sort((a, b) => a.localeCompare(b));

  protected celda(dia: Dia, franja: string): Sesion[] {
    return HORARIO.filter(s => s.dia === dia && `${s.inicio}–${s.fin}` === franja);
  }

  protected delDia(dia: Dia): Sesion[] {
    return HORARIO.filter(s => s.dia === dia).sort((a, b) => a.inicio.localeCompare(b.inicio));
  }

  protected edad(grupoId?: string): string {
    return GRUPOS_HORARIO.find(g => g.id === grupoId)?.edad[this.idioma.actual()] ?? '';
  }
}