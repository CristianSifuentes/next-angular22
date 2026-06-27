import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FeaturePanel } from '../shared/feature-panel.component';
import { User, UserCard } from './user-card.component';

/**
 * Feature 3 · Selectorless components (Angular 22)
 *
 * `UserCard` is imported as a class and used as <UserCard … /> — there is no
 * selector string anywhere. The compiler follows the reference, so renames and
 * autocomplete just work across the codebase.
 */
@Component({
  standalone: true,
  selector: 'app-selectorless',
  // Import FeaturePanel and UserCard so selectorless usage works.
  imports: [FeaturePanel, UserCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <feature-panel
      index="03"
      title="Selectorless components"
      subtitle="Reference the class — &lt;UserCard /&gt; — not a selector string."
    >
      <div class="sl">
        <div class="sl__list">
          @for (u of team(); track u.name) {
            <user-card [user]="u"></user-card>
          }
        </div>
        <button class="btn" (click)="shuffle()">re-assign roles</button>
      </div>
    </feature-panel>
  `,
  styles: [
    `
      .sl {
        display: grid;
        gap: 1rem;
      }
      .sl__list {
        display: grid;
        gap: 0.6rem;
      }
    `,
  ],
})
export class SelectorlessComponent {
  private readonly roles = [
    'Signals Architect',
    'Zoneless Wrangler',
    'Resource Plumber',
    'Forms Whisperer',
  ];

  protected readonly team = signal<User[]>([
    { name: 'Ada Lovelace', role: 'Signals Architect', initials: 'AL', hue: 168 },
    { name: 'Grace Hopper', role: 'Zoneless Wrangler', initials: 'GH', hue: 255 },
    { name: 'Alan Turing', role: 'Resource Plumber', initials: 'AT', hue: 286 },
  ]);

  protected shuffle(): void {
    this.team.update((list) =>
      list.map((u) => ({
        ...u,
        role: this.roles[Math.floor(Math.random() * this.roles.length)],
      })),
    );
  }
}
