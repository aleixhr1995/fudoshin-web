import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { Idioma } from '../../i18n/idioma';
import { Lang } from '../../i18n/texto';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './shell.html',
})
export class Shell {
  constructor() {
    const idioma = inject(Idioma);
    inject(ActivatedRoute).paramMap
      .pipe(takeUntilDestroyed())
      .subscribe(p => idioma.fijar(p.get('lang') as Lang));
  }
}