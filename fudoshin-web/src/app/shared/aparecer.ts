import { Directive, ElementRef, inject, input, numberAttribute, OnDestroy, OnInit } from '@angular/core';

// Uso: <div appAparecer> o con retraso en ms: <div [appAparecer]="200">
@Directive({
  selector: '[appAparecer]',
  host: { class: 'aparecer', '[style.animation-delay.ms]': 'retraso()' },
})
export class Aparecer implements OnInit, OnDestroy {
  readonly retraso = input(0, { alias: 'appAparecer', transform: (v: unknown) => numberAttribute(v, 0) });

  private readonly el = inject(ElementRef<HTMLElement>);
  private observador?: IntersectionObserver;

  ngOnInit() {
    const elemento = this.el.nativeElement;
    this.observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        elemento.classList.add('visible');
        this.observador?.disconnect(); // solo se anima la primera vez
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    this.observador.observe(elemento);
  }

  ngOnDestroy() {
    this.observador?.disconnect();
  }
}