import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from '@openng/optimus-ui/button';
import { Idioma } from '../../core/i18n/idioma';
import { CLASES } from '../../core/data/clases';

type Estado = 'inicial' | 'enviando' | 'ok' | 'error';

@Component({
  selector: 'app-formulario-contacto',
  imports: [ReactiveFormsModule, Button],
  templateUrl: './formulario-contacto.html',
})
export class FormularioContacto {
  protected readonly idioma = inject(Idioma);
  protected readonly clases = CLASES;

  private readonly ENDPOINT: string | null = null; // TODO: poner el de Formspree cuando lo aprueben

  protected readonly estado = signal<Estado>('inicial');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: [''],
    clase: [''],
    mensaje: ['', [Validators.required, Validators.minLength(10)]],
    privacidad: [false, Validators.requiredTrue],
    _gotcha: [''], // campo trampa contra bots: las personas no lo ven
  });

  protected readonly t = {
    titulo: { es: 'O escríbenos aquí', ca: 'O escriu-nos aquí' },
    nombre: { es: 'Nombre', ca: 'Nom' },
    email: { es: 'Email', ca: 'Correu electrònic' },
    telefono: { es: 'Teléfono (opcional)', ca: 'Telèfon (opcional)' },
    clase: { es: '¿Qué clase te interesa?', ca: 'Quina classe t\'interessa?' },
    cualquiera: { es: 'Aún no lo sé', ca: 'Encara no ho sé' },
    mensaje: { es: 'Mensaje', ca: 'Missatge' },
    privacidad: {
      es: 'Acepto que el dojo use mis datos solo para responder a este mensaje.',
      ca: 'Accepto que el dojo faci servir les meves dades només per respondre aquest missatge.',
    },
    enviar: { es: 'Enviar mensaje', ca: 'Enviar missatge' },
    obligatorio: { es: 'Este campo es obligatorio', ca: 'Aquest camp és obligatori' },
    emailMal: { es: 'Revisa el email', ca: 'Revisa el correu' },
    ok: { es: '¡Gracias! Te responderemos lo antes posible.', ca: 'Gràcies! Et respondrem al més aviat possible.' },
    error: {
      es: 'No se ha podido enviar. Prueba otra vez o escríbenos por WhatsApp.',
      ca: 'No s\'ha pogut enviar. Torna-ho a provar o escriu-nos per WhatsApp.',
    },
  };

  // Muestra el error solo cuando el usuario ya ha tocado el campo
  protected mal(campo: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

    protected async enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.estado.set('enviando');

    // Modo prueba: no se envía nada, solo se simula
    if (!this.ENDPOINT) {
      console.info('[Formulario en modo prueba]', this.form.getRawValue());
      await new Promise(r => setTimeout(r, 800));
      this.estado.set('ok');
      this.form.reset();
      return;
    }

    try {
      const r = await fetch(this.ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...this.form.getRawValue(), idioma: this.idioma.actual() }),
      });
      if (!r.ok) throw new Error();
      this.estado.set('ok');
      this.form.reset();
    } catch {
      this.estado.set('error');
    }
  }
}