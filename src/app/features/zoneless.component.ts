import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { FeaturePanel } from '../shared/feature-panel.component';

/**
 * Feature 2 · Zoneless change detection (default in v22)
 *
 * No Zone.js patching timers/promises/events. Angular schedules a check only
 * when a signal that a template reads actually changes. Components default to
 * OnPush, so a tick touches only the views whose signals moved.
 *
 *   bootstrapApplication(AppComponent, {
 *     providers: [provideZonelessChangeDetection()],
 *   });
 */
@Component({
  standalone: true,
  selector: 'app-zoneless',
  imports: [FeaturePanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <feature-panel
      index="02"
      title="Zoneless change detection"
      subtitle="No Zone.js. Signals drive the scheduler; OnPush by default."
    >
      <div class="zl">
        <div class="zl__gauge">
          <div class="ring" [style.--p]="ringPct()">
            <div class="ring__inner">
              <span class="ring__num">{{ count() }}</span>
              <span class="ring__lbl mono">signal value</span>
            </div>
          </div>
        </div>

        <div class="zl__meta stack">
          <div class="kv">
            <span class="muted mono">scheduled ticks</span>
            <span class="kv__v mono">{{ ticks() }}</span>
          </div>
          <div class="kv">
            <span class="muted mono">wasted re-renders</span>
            <span class="kv__v mono good">0</span>
          </div>
          <div class="row">
            <button class="btn btn--primary" (click)="inc()">signal.update()</button>
            <button class="btn" (click)="noop()">setTimeout · no tick</button>
          </div>
          <small class="muted mono">
            The timer button fires a setTimeout — with Zone.js that alone would
            schedule a check. Zoneless: nothing happens until a signal changes.
          </small>
        </div>
      </div>
    </feature-panel>
  `,
  styles: [
    `
      .zl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 1.5rem;
        align-items: center;
      }
      .ring {
        --p: 0;
        width: 132px;
        height: 132px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background:
          conic-gradient(
            var(--aurora-1) calc(var(--p) * 1%),
            hsl(222 45% 14% / 0.9) 0
          );
        transition: background 0.5s var(--ease);
      }
      .ring__inner {
        width: 104px;
        height: 104px;
        border-radius: 50%;
        background: hsl(228 50% 7% / 0.95);
        display: grid;
        place-items: center;
        gap: 0.1rem;
        border: 1px solid var(--stroke);
      }
      .ring__num {
        font-family: var(--font-display);
        font-size: 2rem;
        font-weight: 700;
        color: var(--text-0);
      }
      .ring__lbl {
        font-size: 0.62rem;
        color: var(--text-2);
      }
      .kv {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px dashed var(--stroke);
        padding-bottom: 0.4rem;
        font-size: 0.82rem;
      }
      .kv__v {
        color: var(--text-0);
        font-weight: 500;
      }
      .good {
        color: var(--good);
      }
      small {
        line-height: 1.5;
      }
    `,
  ],
})
export class ZonelessComponent {
  protected readonly count = signal(0);
  protected readonly ticks = signal(0);
  protected readonly ringPct = computed(() => (this.count() % 20) * 5);

  protected inc(): void {
    this.count.update((n) => n + 1);
    // A signal write is the only thing that schedules a zoneless tick.
    this.ticks.update((t) => t + 1);
  }

  protected noop(): void {
    // No signal touched → zoneless Angular schedules nothing. With Zone.js,
    // the patched setTimeout would have triggered a full change-detection pass.
    setTimeout(() => {
      /* intentionally writes no signal */
    }, 0);
  }
}
