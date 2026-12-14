import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  host: { class: 'block' },
})
export class PageHeader {
  readonly antetitulo = input<string>('');
  readonly titulo = input.required<string>();
  readonly texto = input<string>('');
  readonly kanji = input<string>('道');
}