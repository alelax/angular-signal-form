import { inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HighlightLoader } from 'ngx-highlightjs';

@Injectable({
  providedIn: 'root',
})
export class ThemeManager {
  #document = inject(DOCUMENT);
  #hljsLoader = inject(HighlightLoader);
  #storageKey = 'signal-forms-workshop-theme';

  #isLight = signal(true);
  readonly isLight = this.#isLight.asReadonly();

  constructor() {
    const storedTheme = localStorage.getItem(this.#storageKey);
    if (storedTheme === 'dark') {
      this.#isLight.set(false);
      this.#applyDarkTheme();
    } else {
      this.#isLight.set(true);
      this.#applyLightTheme();
    }
  }

  toggleTheme() {
    if (this.#isLight()) {
      this.switchToDarkTheme();
    } else {
      this.switchToLightTheme();
    }
  }

  switchToDarkTheme() {
    this.#isLight.set(false);
    this.#applyDarkTheme();
    localStorage.setItem(this.#storageKey, 'dark');
  }

  switchToLightTheme() {
    this.#isLight.set(true);
    this.#applyLightTheme();
    localStorage.setItem(this.#storageKey, 'light');
  }

  #applyDarkTheme() {
    this.#document.body.classList.add('dark-theme');
    this.#hljsLoader.setTheme('highlightjs-themes/github-dark.css');
  }

  #applyLightTheme() {
    this.#document.body.classList.remove('dark-theme');
    this.#hljsLoader.setTheme('highlightjs-themes/github.css');
  }
}
