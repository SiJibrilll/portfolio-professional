import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-30 bg-surface border-b border-line">
      <div class="max-w-6xl mx-auto px-lg md:px-xl h-20 flex items-center justify-between gap-md">
        <a
          routerLink="/"
          (click)="closeMenu()"
          class="inline-flex items-center gap-sm font-headline text-title-lg text-ink whitespace-nowrap shrink-0"
        >
          <span class="w-3 h-3 rounded-full bg-primary inline-block" aria-hidden="true"></span>
          <span>{{ profile.brandName }}</span>
        </a>

        <nav aria-label="Primary" class="hidden md:flex items-center gap-xs">
          <a
            routerLink="/"
            routerLinkActive="bg-primary-soft text-on-primary-soft"
            [routerLinkActiveOptions]="{ exact: true }"
            class="px-md py-2 rounded-full text-ink-2 hover:text-ink hover:bg-surface-2 font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            routerLink="/works"
            routerLinkActive="bg-primary-soft text-on-primary-soft"
            class="px-md py-2 rounded-full text-ink-2 hover:text-ink hover:bg-surface-2 font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Works
          </a>
          <a
            routerLink="/contact"
            routerLinkActive="bg-primary-soft text-on-primary-soft"
            class="px-md py-2 rounded-full text-ink-2 hover:text-ink hover:bg-surface-2 font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <div class="flex items-center gap-sm shrink-0">
          <a
            routerLink="/contact"
            class="hidden sm:inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            Hire Me
          </a>

          <button
            type="button"
            (click)="toggleMenu()"
            [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
            [attr.aria-expanded]="menuOpen()"
            class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-line text-ink transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <mat-icon class="text-[20px]! w-[20px]! h-[20px]! leading-[20px]!">{{ menuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      @if (menuOpen()) {
        <div class="md:hidden border-t border-line bg-surface px-lg py-md">
          <nav aria-label="Mobile Primary" class="flex flex-col gap-xs">
            <a
              routerLink="/"
              (click)="closeMenu()"
              routerLinkActive="bg-primary-soft text-on-primary-soft"
              [routerLinkActiveOptions]="{ exact: true }"
              class="px-md py-2.5 rounded-full text-ink-2 hover:text-ink hover:bg-surface-2 font-label text-label-lg"
            >
              Home
            </a>
            <a
              routerLink="/works"
              (click)="closeMenu()"
              routerLinkActive="bg-primary-soft text-on-primary-soft"
              class="px-md py-2.5 rounded-full text-ink-2 hover:text-ink hover:bg-surface-2 font-label text-label-lg"
            >
              Works
            </a>
            <a
              routerLink="/contact"
              (click)="closeMenu()"
              routerLinkActive="bg-primary-soft text-on-primary-soft"
              class="px-md py-2.5 rounded-full text-ink-2 hover:text-ink hover:bg-surface-2 font-label text-label-lg"
            >
              Contact
            </a>
            <a
              routerLink="/contact"
              (click)="closeMenu()"
              class="mt-sm inline-flex items-center justify-center px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg"
            >
              Hire Me
            </a>
          </nav>
        </div>
      }
    </header>
  `,
})
export class SiteHeader {
  protected readonly profile = PROFILE;
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
