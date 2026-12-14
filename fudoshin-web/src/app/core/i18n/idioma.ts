import { Injectable, signal } from '@angular/core';
import { Lang } from './texto';

@Injectable({ providedIn: 'root' })
export class Idioma {
  readonly actual = signal<Lang>('es');

  fijar(lang: Lang) {
    this.actual.set(lang);
    document.documentElement.lang = lang;
  }
}