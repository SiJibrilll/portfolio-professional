import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { COLLABORATION_OPTIONS, PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. Hero — direct hire / contact CTAs -->
    <section class="max-w-6xl mx-auto px-lg md:px-xl pt-3xl pb-2xl">
      <div class="max-w-3xl flex flex-col gap-lg">
        <h1 class="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
          Let's work together
        </h1>
        <p class="font-body text-body-lg text-ink-2 text-pretty max-w-prose">
          I'm a Backend &amp; Full-Stack Web Developer based in Yogyakarta, Indonesia—available for engineering roles, freelance builds, and cybersecurity-focused teams.
        </p>
        <div class="flex flex-wrap items-center gap-md pt-sm">
          <a
            [href]="'mailto:' + profile.email"
            class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            Email Me
          </a>
          <a
            [href]="profile.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-surface border border-line text-ink font-label text-label-lg transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>

    <!-- 2. Direct Contact & Hire Options -->
    <section class="max-w-6xl mx-auto px-lg md:px-xl pb-3xl">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-stretch">
        <!-- Direct Contact Card -->
        <div class="lg:col-span-5 bg-surface-2 rounded-lg p-xl flex flex-col gap-lg">
          <div class="flex items-center gap-md">
            @if (!avatarFailed()) {
              <img
                [src]="profile.portraitUrl"
                [alt]="profile.fullName"
                referrerpolicy="no-referrer"
                (error)="avatarFailed.set(true)"
                class="w-14 h-14 rounded-full object-cover object-top border border-line shrink-0"
              />
            } @else {
              <div class="w-14 h-14 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 text-primary">
                <mat-icon class="text-[24px]! w-[24px]! h-[24px]! leading-[24px]!">person</mat-icon>
              </div>
            }
            <div class="flex flex-col">
              <h2 class="font-headline text-headline-md text-ink">Contact Details</h2>
              <p class="font-body text-body-sm text-ink-2">{{ profile.fullName }}</p>
            </div>
          </div>

          <dl class="flex flex-col gap-lg divide-y divide-line">
            <div class="flex items-start gap-md pt-0">
              <span class="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 text-ink">
                <mat-icon class="text-[20px]! w-[20px]! h-[20px]! leading-[20px]!">location_on</mat-icon>
              </span>
              <div class="flex flex-col gap-xs min-w-0">
                <dt class="font-label text-label-md text-ink-2">Location</dt>
                <dd class="font-body text-body-md text-ink">{{ profile.locationWithRemote }}</dd>
              </div>
            </div>

            <div class="flex items-start gap-md pt-lg">
              <span class="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 text-ink">
                <mat-icon class="text-[20px]! w-[20px]! h-[20px]! leading-[20px]!">link</mat-icon>
              </span>
              <div class="flex flex-col gap-xs min-w-0">
                <dt class="font-label text-label-md text-ink-2">LinkedIn</dt>
                <dd class="font-body text-body-md text-ink break-all">
                  <a
                    [href]="profile.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:underline underline-offset-4"
                  >
                    {{ profile.linkedinHandle }}
                  </a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-md pt-lg">
              <span class="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 text-ink">
                <mat-icon class="text-[20px]! w-[20px]! h-[20px]! leading-[20px]!">mail</mat-icon>
              </span>
              <div class="flex flex-col gap-xs min-w-0">
                <dt class="font-label text-label-md text-ink-2">Direct Email</dt>
                <dd class="font-body text-body-md text-ink break-all">
                  <a [href]="'mailto:' + profile.email" class="hover:underline underline-offset-4">
                    {{ profile.email }}
                  </a>
                </dd>
              </div>
            </div>
          </dl>

          <div class="mt-auto pt-md">
            <button
              type="button"
              (click)="copyEmail()"
              class="w-full inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-surface border border-line text-ink font-label text-label-lg transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <mat-icon class="text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">{{ copied() ? 'check' : 'content_copy' }}</mat-icon>
              <span>{{ copied() ? 'Copied ' + profile.email : 'Copy Email Address' }}</span>
            </button>
          </div>
        </div>

        <!-- Hire Me Card -->
        <div class="lg:col-span-7 bg-surface border border-line rounded-lg p-xl flex flex-col gap-lg">
          <div class="flex flex-col gap-xs">
            <h2 class="font-headline text-headline-md text-ink">Let's work together!</h2>
            <p class="font-body text-body-md text-ink-2 text-pretty">
              Whether you're looking to hire for your team or have a project in mind, I'd love to hear from you.
            </p>
          </div>

          <div class="flex flex-col gap-md divide-y divide-line">
            @for (option of collaborationOptions; track option.title; let first = $first) {
              <div [class]="first ? 'flex items-start gap-md pt-0' : 'flex items-start gap-md pt-md'">
                <span class="w-10 h-10 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                  <mat-icon class="text-[20px]! w-[20px]! h-[20px]! leading-[20px]!">{{ option.icon }}</mat-icon>
                </span>
                <div class="flex flex-col gap-xs">
                  <h3 class="font-title text-title-md text-ink">{{ option.title }}</h3>
                  <p class="font-body text-body-sm text-ink-2 text-pretty">{{ option.description }}</p>
                </div>
              </div>
            }
          </div>

          <div class="mt-auto pt-md flex flex-wrap items-center gap-md">
            <a
              [href]="'mailto:' + profile.email + '?subject=Let%27s%20Work%20Together%20%E2%80%94%20Jibrilian%20Wulsa'"
              class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              Send Me an Email
            </a>
            <a
              [href]="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-surface border border-line text-ink font-label text-label-lg transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              Contact Me via LinkedIn
            </a>
            <a
              routerLink="/works"
              class="inline-flex items-center gap-xs px-sm py-2 font-label text-label-lg text-ink hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>See My Works</span>
              <mat-icon class="text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactPage implements OnDestroy {
  protected readonly profile = PROFILE;
  protected readonly collaborationOptions = COLLABORATION_OPTIONS;
  protected readonly avatarFailed = signal(false);
  protected readonly copied = signal(false);

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(this.profile.email).catch(() => undefined);
    }
    this.copied.set(true);
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.copied.set(false);
    }, 2200);
  }

  ngOnDestroy(): void {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
  }
}
