import { ChangeDetectionStrategy, Component, ElementRef, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Content } from '../content/content.model';

const EMAILJS = {
  service: 'service_email_portfolio',
  template: 'template_portfolio',
  publicKey: 'jHuV3S8GpBcTctdLe',
} as const;

type Field = 'name' | 'email' | 'message';
type Status = 'idle' | 'sending' | 'sent' | 'failed';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFormComponent {
  readonly t = input.required<Content['contact']['form']>();

  protected readonly status = signal<Status>('idle');
  protected readonly form = new FormGroup({
    name: this.field(100),
    email: this.field(254, Validators.email),
    message: this.field(5000),
  });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected invalid(name: Field): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  protected async send(): Promise<void> {
    if (this.status() === 'sending') return;

    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const first = (['name', 'email', 'message'] as const).find((n) => this.form.controls[n].invalid);
      this.host.nativeElement.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    this.status.set('sending');
    const { name, email, message } = this.form.getRawValue();
    try {
      // Se descarga recién al enviar, para no sumar peso a la carga inicial.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        { name: name.trim(), email: email.trim(), message: message.trim() },
        EMAILJS.publicKey,
      );
      this.form.reset();
      this.status.set('sent');
    } catch {
      this.status.set('failed');
    }
  }

  private field(max: number, ...extra: (typeof Validators.email)[]) {
    return new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(max), ...extra],
    });
  }
}
