import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { FeaturePanel } from '../shared/feature-panel.component';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  company: { name: string; catchPhrase: string };
}

/**
 * Feature 5 · Resource APIs (stable in v22)
 *
 * `httpResource` is the bridge between async data and the signal world. Change
 * the request signal and it refires on its own; loading and error states are
 * bundled instead of hand-wired bookkeeping.
 *
 *   const userId = signal(1);
 *   const user = httpResource(() => `/api/users/${userId()}`);
 *   user.value()      → the data
 *   user.isLoading()  → in-flight
 *   user.error()      → failure state
 */
@Component({
  standalone: true,
  selector: 'app-resource',
  imports: [FeaturePanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <feature-panel
      index="05"
      title="Resource APIs"
      subtitle="httpResource — value / isLoading / error, refires on signal change."
    >
      <div class="rs">
        <div class="rs__controls">
          <button class="btn" (click)="prev()" [disabled]="userId() <= 1">‹</button>
          <span class="rs__id mono">/users/{{ userId() }}</span>
          <button class="btn" (click)="next()" [disabled]="userId() >= 10">›</button>
        </div>

        <div class="rs__panel" [attr.data-state]="state()">
          @if (user.isLoading()) {
            <div class="rs__skeleton">
              <div class="sk sk--lg"></div>
              <div class="sk"></div>
              <div class="sk sk--sm"></div>
            </div>
          } @else if (user.error()) {
            <div class="rs__error">
              <strong>Request failed</strong>
              <span class="muted mono">user.error() is populated</span>
            </div>
          } @else if (user.value(); as u) {
            <div class="rs__data">
              <h4>{{ u.name }}</h4>
              <span class="muted mono">{{ u.email }}</span>
              <p class="rs__catch">“{{ u.company.catchPhrase }}”</p>
              <span class="badge badge--stable"><span class="dot"></span>{{ u.company.name }}</span>
            </div>
          }
        </div>

        <div class="rs__states">
          <span class="chip" [class.on]="user.isLoading()">isLoading</span>
          <span class="chip" [class.on]="!!user.error()">error</span>
          <span class="chip" [class.on]="!user.isLoading() && !user.error()">value</span>
        </div>
      </div>
    </feature-panel>
  `,
  styles: [
    `
      .rs {
        display: grid;
        gap: 1rem;
      }
      .rs__controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.8rem;
      }
      .rs__id {
        min-width: 110px;
        text-align: center;
        color: var(--aurora-1);
        font-size: 0.86rem;
      }
      .rs__panel {
        min-height: 138px;
        border-radius: 14px;
        border: 1px solid var(--stroke);
        background: hsl(222 45% 10% / 0.55);
        padding: 1.1rem 1.2rem;
        display: grid;
        align-content: center;
      }
      .rs__data h4 {
        font-family: var(--font-display);
        color: var(--text-0);
        font-size: 1.15rem;
        margin-bottom: 0.1rem;
      }
      .rs__catch {
        margin: 0.7rem 0;
        color: var(--text-1);
        font-style: italic;
        font-size: 0.9rem;
      }
      .rs__skeleton {
        display: grid;
        gap: 0.6rem;
      }
      .sk {
        height: 14px;
        border-radius: 7px;
        background: linear-gradient(
          100deg,
          hsl(222 40% 18% / 0.6) 30%,
          hsl(222 40% 28% / 0.8) 50%,
          hsl(222 40% 18% / 0.6) 70%
        );
        background-size: 220% 100%;
        animation: shimmer 1.3s linear infinite;
      }
      .sk--lg {
        height: 22px;
        width: 60%;
      }
      .sk--sm {
        width: 40%;
      }
      @keyframes shimmer {
        to {
          background-position: -220% 0;
        }
      }
      .rs__error {
        display: grid;
        gap: 0.3rem;
        color: var(--bad);
      }
      .rs__states {
        display: flex;
        gap: 0.5rem;
        justify-content: center;
      }
      .chip {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        padding: 0.3rem 0.7rem;
        border-radius: 999px;
        border: 1px solid var(--stroke);
        color: var(--text-2);
        transition: all 0.3s var(--ease);
      }
      .chip.on {
        color: var(--text-0);
        border-color: var(--aurora-1);
        background: hsl(168 70% 50% / 0.14);
        box-shadow: 0 0 0 3px hsl(168 70% 50% / 0.1);
      }
    `,
  ],
})
export class ResourceComponent {
  protected readonly userId = signal(1);

  // Reactive request: change userId() and httpResource refires automatically.
  protected readonly user = httpResource<ApiUser>(
    () => `https://jsonplaceholder.typicode.com/users/${this.userId()}`,
  );

  protected state(): 'loading' | 'error' | 'ready' {
    if (this.user.isLoading()) return 'loading';
    if (this.user.error()) return 'error';
    return 'ready';
  }

  protected next(): void {
    this.userId.update((id) => Math.min(10, id + 1));
  }
  protected prev(): void {
    this.userId.update((id) => Math.max(1, id - 1));
  }
}
