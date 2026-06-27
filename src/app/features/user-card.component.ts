import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface User {
  readonly name: string;
  readonly role: string;
  readonly initials: string;
  readonly hue: number;
}

/**
 * A selectorless component (Angular 22).
 *
 * Note: no `selector` in the decorator. Consumers import the class and write
 * <UserCard [user]="…" /> directly — renames propagate, autocomplete works,
 * and there is no selector string to collide or forget.
 */
@Component({
  standalone: true,
  selector: 'user-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="uc">
      <div
        class="uc__avatar"
        [style.--h]="user().hue"
      >
        {{ user().initials }}
      </div>
      <div class="uc__body">
        <strong>{{ user().name }}</strong>
        <span class="muted">{{ user().role }}</span>
      </div>
      <span class="uc__pulse"></span>
    </div>
  `,
  styles: [
    `
      .uc {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 0.8rem;
        padding: 0.7rem 0.85rem;
        border-radius: 14px;
        background: hsl(222 45% 12% / 0.6);
        border: 1px solid var(--stroke);
        transition: transform 0.35s var(--ease), border-color 0.35s var(--ease);
      }
      .uc:hover {
        transform: translateX(4px);
        border-color: var(--stroke-strong);
      }
      .uc__avatar {
        width: 40px;
        height: 40px;
        border-radius: 11px;
        display: grid;
        place-items: center;
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 0.85rem;
        color: #07121f;
        background: linear-gradient(
          150deg,
          hsl(var(--h) 90% 72%),
          hsl(calc(var(--h) + 40) 90% 66%)
        );
      }
      .uc__body {
        display: grid;
        line-height: 1.25;
      }
      .uc__body strong {
        color: var(--text-0);
        font-size: 0.92rem;
      }
      .uc__body .muted {
        font-size: 0.76rem;
      }
      .uc__pulse {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--good);
        box-shadow: 0 0 0 0 hsl(152 70% 50% / 0.5);
        animation: pulse 2.4s var(--ease) infinite;
      }
      @keyframes pulse {
        0% {
          box-shadow: 0 0 0 0 hsl(152 70% 50% / 0.5);
        }
        70% {
          box-shadow: 0 0 0 8px hsl(152 70% 50% / 0);
        }
        100% {
          box-shadow: 0 0 0 0 hsl(152 70% 50% / 0);
        }
      }
    `,
  ],
})
export class UserCard {
  readonly user = input.required<User>();
}
