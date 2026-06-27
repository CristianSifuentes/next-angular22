import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal,
} from '@angular/core';
import { debounced } from '@angular/core';
import { FeaturePanel } from '../shared/feature-panel.component';

/**
 * Feature 4 · debounced() (Angular 22)
 *
 * A signal primitive for the textbook search-box problem — no toObservable /
 * debounceTime / switchMap / toSignal pipeline, no pulling in RxJS:
 *
 *   const query = signal('');
 *   const debouncedQuery = debounced(query, 300);
 *   effect(() => search(debouncedQuery()));   // settles 300ms after last keypress
 */
@Component({
  standalone: true,
  selector: 'app-debounced',
  imports: [FeaturePanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <feature-panel
      index="04"
      title="debounced()"
      subtitle="A signal helper for the search box — RxJS no longer required."
    >
      <div class="db">
        <div class="field">
          <label for="db-q">Search the docs</label>
          <input
            id="db-q"
            class="input"
            [value]="query()"
            (input)="onInput($event)"
            placeholder="type quickly…"
            autocomplete="off"
          />
        </div>

        <div class="db__wires">
          <div class="wire">
            <span class="wire__lbl mono">query()</span>
            <span class="wire__val mono live">{{ query() || '∅' }}</span>
          </div>
          <div class="wire wire--out">
            <span class="wire__lbl mono">debounced(300)</span>
            <span class="wire__val mono settled" [class.pending]="pending()">
              {{ debouncedQuery.value() || '∅' }}
            </span>
          </div>
        </div>

        <div class="db__meta">
          <span class="badge"><span class="dot"></span>{{ fired() }} searches fired</span>
          <span class="muted mono">{{ keystrokes() }} keystrokes</span>
        </div>
      </div>
    </feature-panel>
  `,
  styles: [
    `
      .db {
        display: grid;
        gap: 1.1rem;
      }
      .db__wires {
        display: grid;
        gap: 0.55rem;
      }
      .wire {
        display: grid;
        grid-template-columns: 130px 1fr;
        align-items: center;
        gap: 0.8rem;
        padding: 0.55rem 0.8rem;
        border-radius: 12px;
        background: hsl(222 45% 10% / 0.6);
        border: 1px solid var(--stroke);
      }
      .wire--out {
        border-color: hsl(168 70% 55% / 0.35);
      }
      .wire__lbl {
        font-size: 0.72rem;
        color: var(--text-2);
      }
      .wire__val {
        font-size: 0.86rem;
        color: var(--text-0);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .wire__val.settled {
        color: var(--aurora-1);
      }
      .wire__val.pending {
        color: var(--warn);
        opacity: 0.7;
      }
      .db__meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
      }
      .db__meta .mono {
        font-size: 0.74rem;
      }
    `,
  ],
})
export class DebouncedComponent {
  protected readonly query = signal('signal forms');
  // The whole point — one line replaces the RxJS pipeline.
  protected readonly debouncedQuery = debounced(this.query, 300);

  protected readonly keystrokes = signal(0);
  protected readonly fired = signal(0);
  // "pending" = the raw value has moved ahead of the settled, debounced value.
  protected readonly pending = computed(
    () => this.query() !== this.debouncedQuery.value(),
  );

  constructor() {
    // Settles 300ms after the last change — fires once, not once-per-keystroke.
    effect(() => {
      this.debouncedQuery.value();
      this.fired.update((n) => n + 1);
    });
  }

  protected onInput(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
    this.keystrokes.update((n) => n + 1);
  }
}
