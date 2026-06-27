import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { AppComponent } from './app/app.component';

/**
 * Angular 22 bootstrap.
 *
 * No Zone.js: change detection runs off Angular's signal graph. New apps
 * scaffold zoneless by default in v22 — components are OnPush, and SSR ships
 * incremental hydration out of the box.
 */
bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(withFetch()),
  ],
}).catch((err) => console.error(err));
