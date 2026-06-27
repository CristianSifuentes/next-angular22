import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Presentational chrome for a single feature on the bento board.
 *
 * Selectorless usage (Angular 22): consumers import the class and reference it
 * directly in their template as <FeaturePanel …/> — no selector string.
 */
@Component({
  standalone: true,
  selector: 'feature-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="glass panel">
      <header class="panel__head">
        <div class="panel__index mono">{{ index() }}</div>
        <div class="panel__titles">
          <h3>{{ title() }}</h3>
          <p class="muted">{{ subtitle() }}</p>
        </div>
        <span class="badge badge--stable">
          <span class="dot"></span>{{ status() }}
        </span>
      </header>

      <div class="panel__body">
        <ng-content />
      </div>
    </article>
  `,
  styles: [
    `
      .panel {
        padding: 1.4rem 1.5rem 1.6rem;
        height: 100%;
        display: grid;
        grid-template-rows: auto 1fr;
        gap: 1.2rem;
        container-type: inline-size;
      }
      .panel__head {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 1rem;
      }
      .panel__index {
        display: grid;
        place-items: center;
        width: 42px;
        height: 42px;
        border-radius: 12px;
        font-weight: 600;
        color: var(--text-0);
        background: linear-gradient(150deg, var(--aurora-2), var(--aurora-3));
        box-shadow: 0 10px 24px -12px var(--aurora-3);
      }
      .panel__titles h3 {
        font-size: 1.12rem;
      }
      .panel__titles p {
        font-size: 0.82rem;
        margin-top: 0.15rem;
      }
      @container (max-width: 360px) {
        .panel__head {
          grid-template-columns: auto 1fr;
        }
        .badge {
          display: none;
        }
      }
    `,
  ],
})
export class FeaturePanel {
  readonly index = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly status = input<string>('Stable in v22');
}
