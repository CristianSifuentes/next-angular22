import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SignalFormComponent } from './features/signal-form.component';
import { ZonelessComponent } from './features/zoneless.component';
import { SelectorlessComponent } from './features/selectorless.component';
import { DebouncedComponent } from './features/debounced.component';
import { ResourceComponent } from './features/resource.component';

/**
 * Aurora — the app shell.
 *
 * A bento board of the five Angular 22 features. Selectorless imports: every
 * child is referenced as a class (<SignalFormComponent /> …), no selectors.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SignalFormComponent,
    ZonelessComponent,
    DebouncedComponent,
    SelectorlessComponent,
    ResourceComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="shell">
      <header class="hero">
        <span class="hero__eyebrow">
          <span class="dot"></span>Angular {{ version() }} · the experimental tags came off
        </span>
        <h1 class="hero__title">
          The new way is just <span class="gradient-text">the way</span>.
        </h1>
        <p class="hero__lede">
          Signals, zoneless change detection, Signal Forms and the Resource APIs
          are no longer previews — they’re the default path. Five features that
          change your day-to-day, each one live below.
        </p>
        <div class="hero__chips">
          @for (c of chips(); track c) {
            <span class="badge">{{ c }}</span>
          }
        </div>
      </header>

      <section class="bento">
        <div class="bento__cell bento__cell--tall">
          <app-signal-form></app-signal-form>
        </div>
        <div class="bento__cell">
          <app-zoneless></app-zoneless>
        </div>
        <div class="bento__cell">
          <app-debounced></app-debounced>
        </div>
        <div class="bento__cell">
          <app-selectorless></app-selectorless>
        </div>
        <div class="bento__cell bento__cell--wide">
          <app-resource></app-resource>
        </div>
      </section>

      <footer class="foot">
        <span class="muted mono">Aurora · zoneless · OnPush · Vitest-ready</span>
        <span class="muted mono">Backward compatible — migrate at your own pace.</span>
      </footer>
    </main>
  `,
  styles: [
    `
      .shell {
        max-width: 1180px;
        margin: 0 auto;
        padding: clamp(2rem, 5vw, 4.5rem) clamp(1rem, 4vw, 2.5rem) 4rem;
      }

      /* Hero */
      .hero {
        text-align: center;
        max-width: 760px;
        margin: 0 auto clamp(2.5rem, 6vw, 4rem);
      }
      .hero__eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--font-mono);
        font-size: 0.76rem;
        color: var(--text-1);
        padding: 0.4rem 0.9rem;
        border-radius: 999px;
        border: 1px solid var(--stroke);
        background: hsl(222 40% 14% / 0.5);
        backdrop-filter: blur(10px);
      }
      .hero__eyebrow .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--good);
        box-shadow: 0 0 0 4px hsl(152 70% 50% / 0.2);
      }
      .hero__title {
        font-size: clamp(2.4rem, 7vw, 4.2rem);
        font-weight: 800;
        margin: 1.3rem 0 1rem;
      }
      .hero__lede {
        font-size: clamp(1rem, 2.2vw, 1.15rem);
        color: var(--text-1);
        line-height: 1.6;
        max-width: 620px;
        margin: 0 auto 1.6rem;
      }
      .hero__chips {
        display: flex;
        gap: 0.5rem;
        justify-content: center;
        flex-wrap: wrap;
      }

      /* Bento grid */
      .bento {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: clamp(1rem, 2vw, 1.4rem);
        grid-auto-rows: minmax(0, auto);
      }
      .bento__cell {
        grid-column: span 3;
      }
      .bento__cell--tall {
        grid-column: span 3;
        grid-row: span 2;
      }
      .bento__cell--wide {
        grid-column: span 6;
      }

      @media (max-width: 880px) {
        .bento {
          grid-template-columns: 1fr;
        }
        .bento__cell,
        .bento__cell--tall,
        .bento__cell--wide {
          grid-column: span 1;
          grid-row: auto;
        }
      }

      /* Footer */
      .foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
        margin-top: 3rem;
        padding-top: 1.5rem;
        border-top: 1px solid var(--stroke);
        font-size: 0.76rem;
      }
    `,
  ],
})
export class AppComponent {
  protected readonly version = signal(22);
  protected readonly chips = signal([
    'Signal Forms',
    'Zoneless',
    'Selectorless',
    'debounced()',
    'httpResource',
  ]);
}
