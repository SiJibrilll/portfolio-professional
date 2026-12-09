import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CAPABILITIES, EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolio-data';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. Hero — personal intro with portrait -->
    <section class="max-w-6xl mx-auto px-lg md:px-xl pt-3xl pb-2xl md:pt-4xl md:pb-3xl">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
        <div class="lg:col-span-7 flex flex-col gap-lg">
          <h1 class="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
            {{ profile.roleHeadline }}
          </h1>
          <p class="font-body text-body-lg text-ink-2 text-pretty max-w-prose">
            {{ profile.heroSummary }}
          </p>
          <div class="flex flex-wrap items-center gap-md pt-sm">
            <a
              routerLink="/works"
              class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              Explore My Work
            </a>
            <a
              routerLink="/contact"
              class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-surface border border-line text-ink font-label text-label-lg transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto rounded-xl overflow-hidden border border-line bg-surface-2 flex items-center justify-center">
            @if (!portraitFailed()) {
              <img
                [src]="profile.portraitUrl"
                [alt]="profile.portraitAlt"
                referrerpolicy="no-referrer"
                (error)="portraitFailed.set(true)"
                class="w-full h-full object-cover object-top"
              />
            } @else {
              <div class="p-xl text-center flex flex-col items-center gap-sm text-ink-2">
                <mat-icon class="text-[48px]! w-[48px]! h-[48px]! leading-[48px]! text-primary">person</mat-icon>
                <span class="font-title text-title-md text-ink">{{ profile.fullName }}</span>
                <span class="font-body text-body-sm">{{ profile.location }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Feature Highlights — Core Capabilities -->
    <section class="bg-surface-2 border-y border-line py-3xl">
      <div class="max-w-6xl mx-auto px-lg md:px-xl flex flex-col gap-xl">
        <div class="max-w-2xl flex flex-col gap-sm">
          <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-ink text-balance">
            What I Build
          </h2>
          <p class="font-body text-body-lg text-ink-2 text-pretty">
            Bridging reliable backend engineering, cybersecurity practices, and clean product interfaces.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
          @for (cap of capabilities; track cap.title) {
            <article class="bg-surface border border-line rounded-md p-lg flex flex-col gap-md h-full">
              <div class="w-11 h-11 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                <mat-icon class="text-[22px]! w-[22px]! h-[22px]! leading-[22px]!">{{ cap.icon }}</mat-icon>
              </div>
              <header>
                <h3 class="font-title text-title-lg text-ink">{{ cap.title }}</h3>
              </header>
              <p class="font-body text-body-md text-ink-2 text-pretty">{{ cap.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- 3. Featured Projects — Real client screenshots -->
    <section class="max-w-6xl mx-auto px-lg md:px-xl py-3xl flex flex-col gap-xl">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
        <div class="flex flex-col gap-xs">
          <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
            Featured Projects
          </h2>
          <p class="font-body text-body-lg text-ink-2">
            Production systems built for real clients and organizations.
          </p>
        </div>
        <a
          routerLink="/works"
          class="inline-flex items-center gap-xs font-label text-label-lg text-ink hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          <span>View All Works</span>
          <mat-icon class="text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
        @for (project of featuredProjects; track project.slug) {
          <article class="bg-surface border border-line rounded-lg overflow-hidden flex flex-col h-full transition-shadow duration-200 hover:shadow-md">
            <a
              [routerLink]="['/works', project.slug]"
              class="aspect-[16/9] w-full bg-surface-2 overflow-hidden border-b border-line block"
            >
              @if (project.coverImage && !failedImages()[project.slug]) {
                <img
                  [src]="project.coverImage"
                  [alt]="project.coverAlt || project.title"
                  referrerpolicy="no-referrer"
                  (error)="markImageFailed(project.slug)"
                  class="w-full h-full object-cover object-top"
                />
              } @else {
                <div class="w-full h-full flex flex-col items-center justify-center gap-xs p-lg text-ink-2">
                  <mat-icon class="text-[36px]! w-[36px]! h-[36px]! leading-[36px]! text-primary">web</mat-icon>
                  <span class="font-title text-title-md text-ink text-center">{{ project.title }}</span>
                </div>
              }
            </a>

            <div class="p-lg flex flex-col flex-1 gap-md">
              <header class="flex flex-col gap-xs">
                <div class="flex items-center justify-between gap-sm">
                  <span
                    [class]="project.highlightBadge
                      ? 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm whitespace-nowrap'
                      : 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-2 text-ink font-label text-label-sm whitespace-nowrap'"
                  >
                    {{ project.homeBadge }}
                  </span>
                  <span class="font-body text-body-sm text-ink-2 truncate">{{ project.organization }}</span>
                </div>
                <h3 class="font-title text-title-lg text-ink">
                  <a [routerLink]="['/works', project.slug]" class="hover:underline underline-offset-4">
                    {{ project.title }}
                  </a>
                </h3>
                <p class="font-body text-body-sm text-ink-2 text-pretty">{{ project.homeSummary }}</p>
              </header>

              <div class="flex items-center justify-between gap-sm text-ink-2 pt-sm border-t border-line mt-auto">
                <span class="font-body text-body-sm whitespace-nowrap">{{ project.timelineShort }}</span>
                <span class="font-label text-label-sm text-ink text-right">{{ project.techShort }}</span>
              </div>

              <footer>
                <a
                  [routerLink]="['/works', project.slug]"
                  class="inline-flex items-center gap-xs font-label text-label-md text-ink hover:underline underline-offset-4"
                >
                  <span>Read Case Study</span>
                  <mat-icon class="text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">arrow_forward</mat-icon>
                </a>
              </footer>
            </div>
          </article>
        }
      </div>
    </section>

    <!-- 4. Experience & Education -->
    <section class="bg-surface-2 border-t border-line py-3xl">
      <div class="max-w-6xl mx-auto px-lg md:px-xl flex flex-col gap-xl">
        <div class="max-w-2xl flex flex-col gap-xs">
          <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
            Experience &amp; Education
          </h2>
          <p class="font-body text-body-lg text-ink-2">
            Hands-on engineering roles alongside my Software Engineering studies at UGM.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
          @for (exp of experiences; track exp.role + exp.organization) {
            <article class="bg-surface border border-line rounded-md p-lg flex flex-col gap-sm">
              <div class="flex items-center justify-between gap-sm">
                <span
                  [class]="exp.isCurrent
                    ? 'font-label text-label-sm px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft whitespace-nowrap'
                    : 'font-label text-label-sm px-2.5 py-0.5 rounded-full bg-surface-2 text-ink whitespace-nowrap'"
                >
                  {{ exp.period }}
                </span>
                <span class="font-body text-body-sm text-ink-2 truncate">{{ exp.organization }}</span>
              </div>
              <h3 class="font-title text-title-lg text-ink">{{ exp.role }}</h3>
              <p class="font-body text-body-md text-ink-2 text-pretty">{{ exp.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- 5. Closing Call to Action -->
    <section class="border-t border-line py-3xl md:py-4xl">
      <div class="max-w-3xl mx-auto px-lg md:px-xl text-center flex flex-col items-center gap-md">
        <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-ink text-balance">
          Let's Build Something Meaningful Together
        </h2>
        <p class="font-body text-body-lg text-ink-2 text-pretty">
          Open to backend engineering collaborations, freelance web projects, and cybersecurity-focused teams.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-md pt-sm">
          <a
            routerLink="/contact"
            class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            Get in Touch
          </a>
        </div>
        <a
          [href]="'mailto:' + profile.email"
          class="font-label text-label-md text-ink-2 hover:text-ink underline underline-offset-4 pt-xs"
        >
          {{ profile.email }}
        </a>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly profile = PROFILE;
  protected readonly capabilities = CAPABILITIES;
  protected readonly experiences = EXPERIENCES;
  protected readonly featuredProjects = PROJECTS.filter((p) => p.featuredOnHome);

  protected readonly portraitFailed = signal(false);
  protected readonly failedImages = signal<Record<string, boolean>>({});

  protected markImageFailed(slug: string): void {
    this.failedImages.update((prev) => ({ ...prev, [slug]: true }));
  }
}
