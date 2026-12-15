import { Component, inject } from '@angular/core';
import { Idioma } from '../../../core/i18n/idioma';
import { Texto } from '../../../core/i18n/texto';
import { SectionTitle } from '../../../shared/section-title/section-title';

interface Hito {
  anio: number;
  titulo: Texto;
  texto: Texto;
  destacado?: boolean;
}

@Component({
  selector: 'app-dojo-linaje',
  imports: [SectionTitle],
  templateUrl: './dojo-linaje.html',
})
export class DojoLinaje {
  protected readonly idioma = inject(Idioma);

  protected readonly t = {
    antetitulo: { es: 'El dojo', ca: 'El dojo' },
    titulo: { es: 'Una escuela con raíces', ca: 'Una escola amb arrels' },
    lema: {
      es: 'La finalidad de nuestra escuela es formar buenas personas a través de la práctica continuada del karate.',
      ca: 'La finalitat de la nostra escola és formar bones persones a través de la pràctica continuada del karate.',
    },
    estilo: {
      es: 'Practicamos Karate-Do Kushin Kai.',
      ca: 'Practiquem Karate-Do Kushin Kai.',
    },
  } satisfies Record<string, Texto>;

  protected readonly kushinKai: { kanji: string; lectura: string; significado: Texto }[] = [
    { kanji: '空', lectura: 'KU', significado: { es: 'Infinidad', ca: 'Infinitat' } },
    { kanji: '心', lectura: 'SHIN', significado: { es: 'Alma o espíritu', ca: 'Ànima o esperit' } },
    { kanji: '会', lectura: 'KAI', significado: { es: 'Asociación', ca: 'Associació' } },
  ];

  protected readonly hitos: Hito[] = [
    {
      anio: 1946,
      titulo: { es: 'Nace el estilo en Japón', ca: "Neix l'estil al Japó" },
      texto: {
        es: 'El maestro Akio Nozoe funda el Karate-Do Kenkyu Kai.',
        ca: 'El mestre Akio Nozoe funda el Karate-Do Kenkyu Kai.',
      },
    },
    {
      anio: 1977,
      titulo: { es: 'Llega a Barcelona', ca: 'Arriba a Barcelona' },
      texto: {
        es: "El maestro Kenji Hayashi lo introduce en Barcelona y funda el Fuji Dojo en L'Hospitalet.",
        ca: "El mestre Kenji Hayashi l'introdueix a Barcelona i funda el Fuji Dojo a L'Hospitalet.",
      },
    },
    {
      anio: 2016,
      titulo: { es: 'Abre Fudoshin Dojo', ca: "S'obre Fudoshin Dojo" },
      texto: {
        es: 'Abrimos las puertas del dojo en Gràcia.',
        ca: 'Obrim les portes del dojo a Gràcia.',
      },
    },
    {
      anio: 2026,
      titulo: { es: 'Diez años de tatami', ca: 'Deu anys de tatami' },
      texto: {
        es: 'Celebramos una década formando alumnos y familias.',
        ca: 'Celebrem una dècada formant alumnes i famílies.',
      },
      destacado: true,
    },
  ];
}
