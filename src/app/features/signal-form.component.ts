import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { FeaturePanel } from '../shared/feature-panel.component';

/**
 * Feature 1 · Signal Forms (stable in v22)
 *
 * The model is built from signals; Angular tracks it from there. Editing one
 * field reacts only to that field — nothing else in the form recomputes.
 *
 * Idiomatic v22 shape:
 *
 *   const name  = signal('');
 *   const email = signal('');
 *   const form  = signalForm({ name, email });
 *
 * Here we model the same fine-grained behaviour with plain signals + computed
 * validators so the reactivity is visible: watch the "renders" counter per
 * field — only the field you touch ticks up.
 */
@Component({
  standalone: true,
  selector: 'app-signal-form',
  imports: [FeaturePanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <feature-panel
      index="01"
      title="Signal Forms"
      subtitle="Fine-grained updates — touch one field, only it reacts."
    >
      <div class="sf">
        <div class="field">
          <label for="sf-name">Display name</label>
          <input
            id="sf-name"
            class="input"
            [class.is-invalid]="nameError()"
            [value]="name()"
            (input)="onName($event)"
            placeholder="Ada Lovelace"
          />
          <small class="hint" [class.err]="nameError()">
            {{ nameError() || 'renders: ' + nameRenders() }}
          </small>
        </div>

        <div class="field">
          <label for="sf-email">Email</label>
          <input
            id="sf-email"
            class="input"
            [class.is-invalid]="emailError()"
            [value]="email()"
            (input)="onEmail($event)"
            placeholder="ada@analytical.engine"
          />
          <small class="hint" [class.err]="emailError()">
            {{ emailError() || 'renders: ' + emailRenders() }}
          </small>
        </div>

        <div class="sf__status">
          <span class="badge" [class.badge--stable]="valid()">
            <span class="dot" [style.background]="valid() ? null : 'var(--bad)'"></span>
            form {{ valid() ? 'valid' : 'invalid' }}
          </span>
          <span class="muted mono">{{ totalRenders() }} field reactions total</span>
        </div>
      </div>
    </feature-panel>
  `,
  styles: [
    `
      .sf {
        display: grid;
        gap: 1.1rem;
      }
      .hint {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: var(--text-2);
      }
      .hint.err {
        color: var(--bad);
      }
      .sf__status {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding-top: 0.3rem;
        border-top: 1px solid var(--stroke);
      }
      .sf__status .mono {
        font-size: 0.74rem;
      }
    `,
  ],
})
export class SignalFormComponent {
  // The model — one signal per field.
  protected readonly name = signal('Ada Lovelace');
  protected readonly email = signal('ada@analytical.engine');

  // Per-field reaction counters prove updates stay local.
  protected readonly nameRenders = signal(0);
  protected readonly emailRenders = signal(0);
  protected readonly totalRenders = computed(
    () => this.nameRenders() + this.emailRenders(),
  );

  // Derived validation — recomputes lazily, only for the field that changed.
  protected readonly nameError = computed(() =>
    this.name().trim().length < 2 ? 'at least 2 characters' : '',
  );
  protected readonly emailError = computed(() =>
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(this.email()) ? '' : 'enter a valid email',
  );
  protected readonly valid = computed(
    () => !this.nameError() && !this.emailError(),
  );

  protected onName(e: Event): void {
    this.name.set((e.target as HTMLInputElement).value);
    this.nameRenders.update((n) => n + 1);
  }

  protected onEmail(e: Event): void {
    this.email.set((e.target as HTMLInputElement).value);
    this.emailRenders.update((n) => n + 1);
  }
}
