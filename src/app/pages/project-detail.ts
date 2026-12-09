import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { ImageLightbox, LightboxImage } from '../components/image-lightbox';
import { PROJECTS } from '../data/portfolio-data';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, MatIconModule, ImageLightbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as item) {
      <!-- 1. Detail Header -->
      <section [class]="item.coverImage ? 'max-w-6xl mx-auto px-lg md:px-xl pt-2xl pb-2xl' : 'max-w-6xl mx-auto px-lg md:px-xl pt-3xl pb-2xl'">
        <div class="flex flex-col gap-xl">
          @if (item.coverImage) {
            <button
              type="button"
              (click)="openLightbox(item.coverImage, item.coverAlt || item.title, item.title, item.subtitle)"
              class="group relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-2 border border-line text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              [attr.aria-label]="'Inspect ' + item.title + ' screenshot'"
            >
              @if (!coverFailed()) {
                <img
                  [src]="item.coverImage"
                  [alt]="item.coverAlt || item.title"
                  referrerpolicy="no-referrer"
                  (error)="coverFailed.set(true)"
                  class="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.01]"
                />
                <span class="opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute bottom-4 right-4 inline-flex items-center gap-xs px-md py-2 rounded-full bg-surface/95 border border-line text-ink font-label text-label-sm shadow-sm">
                  <mat-icon class="text-[16px]! w-[16px]! h-[16px]! leading-[16px]!">zoom_in</mat-icon>
                  <span>Inspect</span>
                </span>
              } @else {
                <div class="w-full h-full flex flex-col items-center justify-center gap-xs p-xl text-ink-2">
                  <mat-icon class="text-[40px]! w-[40px]! h-[40px]! leading-[40px]! text-primary">web</mat-icon>
                  <span class="font-title text-title-lg text-ink">{{ item.title }}</span>
                </div>
              }
            </button>
          }

          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-xl pb-xl border-b border-line">
            <div class="flex flex-col gap-sm max-w-2xl">
              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
                {{ item.title }}
              </h1>
              <p class="font-body text-body-lg text-ink-2 text-pretty">
                {{ item.subtitle }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-lg">
              <!-- 3 counts -->
              <div class="grid grid-cols-3 gap-lg pr-md">
                @for (stat of item.stats; track stat.label) {
                  <div class="flex flex-col">
                    <span
                      [class]="stat.isNumeric
                        ? 'font-headline text-headline-md text-ink tabular-nums'
                        : 'font-headline text-headline-md text-ink'"
                    >
                      {{ stat.value }}
                    </span>
                    <span class="font-body text-body-sm text-ink-2">{{ stat.label }}</span>
                  </div>
                }
              </div>

              <a
                routerLink="/works"
                class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                Back to Works
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Property List & 3. Prose Block -->
      <section class="max-w-6xl mx-auto px-lg md:px-xl pb-3xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <!-- 2. Property List — three properties -->
          <aside class="lg:col-span-4 bg-surface-2 rounded-lg p-xl flex flex-col gap-lg">
            <h2 class="font-headline text-headline-md text-ink">Project Specifications</h2>
            <dl class="flex flex-col gap-md divide-y divide-line">
              <div class="flex flex-col gap-xs pt-0">
                <dt class="font-label text-label-md text-ink-2">{{ item.specClientLabel }}</dt>
                <dd class="font-body text-body-md text-ink">{{ item.specClientValue }}</dd>
              </div>
              <div class="flex flex-col gap-xs pt-md">
                <dt class="font-label text-label-md text-ink-2">{{ item.specStackLabel }}</dt>
                <dd class="font-body text-body-md text-ink">{{ item.specStackValue }}</dd>
              </div>
              <div class="flex flex-col gap-xs pt-md">
                <dt class="font-label text-label-md text-ink-2">Timeline</dt>
                <dd class="font-body text-body-md text-ink">{{ item.specTimelineValue }}</dd>
              </div>
            </dl>
          </aside>

          <!-- 3. Prose Block — 2 sections + 3 points -->
          <div class="lg:col-span-8 flex flex-col gap-2xl">
            <article class="flex flex-col gap-sm">
              <h2 class="font-headline text-headline-md text-ink">The Brief</h2>
              <p class="font-body text-body-lg text-ink-2 text-pretty max-w-prose">
                {{ item.brief }}
              </p>
            </article>

            <article class="flex flex-col gap-sm">
              <h2 class="font-headline text-headline-md text-ink">The Outcome</h2>
              <p class="font-body text-body-lg text-ink-2 text-pretty max-w-prose">
                {{ item.outcome }}
              </p>
            </article>

            <ul class="flex flex-col gap-md pt-md border-t border-line">
              @for (point of item.highlights; track point) {
                <li class="flex items-center gap-md">
                  <span class="w-8 h-8 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                    <mat-icon class="text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">check</mat-icon>
                  </span>
                  <span class="font-body text-body-md text-ink">{{ point }}</span>
                </li>
              }
            </ul>
          </div>
        </div>
      </section>

      <!-- 4. Product Screenshots — Additional Views (when available) -->
      @if (item.gallery && item.gallery.length > 0) {
        <section class="max-w-6xl mx-auto px-lg md:px-xl pb-3xl">
          <div class="flex flex-col gap-xl pt-2xl border-t border-line">
            <div class="max-w-2xl flex flex-col gap-xs">
              <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
                {{ item.galleryTitle || 'Inside the System' }}
              </h2>
              <p class="font-body text-body-lg text-ink-2 text-pretty">
                {{ item.gallerySubtitle }}
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
              @for (shot of item.gallery; track shot.title; let idx = $index) {
                <figure class="bg-surface border border-line rounded-lg overflow-hidden flex flex-col h-full">
                  <button
                    type="button"
                    (click)="openLightbox(shot.imageUrl, shot.alt, shot.title, shot.caption)"
                    class="group relative aspect-[16/10] w-full bg-surface-2 overflow-hidden border-b border-line block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    [attr.aria-label]="'Inspect ' + shot.title"
                  >
                    @if (!failedGallery()[idx]) {
                      <img
                        [src]="shot.imageUrl"
                        [alt]="shot.alt"
                        referrerpolicy="no-referrer"
                        (error)="markGalleryFailed(idx)"
                        class="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    } @else {
                      <div class="w-full h-full flex flex-col items-center justify-center gap-xs p-md text-ink-2">
                        <mat-icon class="text-[28px]! w-[28px]! h-[28px]! leading-[28px]! text-primary">image</mat-icon>
                        <span class="font-label text-label-md text-ink text-center">{{ shot.title }}</span>
                      </div>
                    }
                  </button>
                  <figcaption class="p-lg flex flex-col gap-xs flex-1">
                    <h3 class="font-title text-title-md text-ink">{{ shot.title }}</h3>
                    <p class="font-body text-body-sm text-ink-2 text-pretty">{{ shot.caption }}</p>
                  </figcaption>
                </figure>
              }
            </div>
          </div>
        </section>
      }

      <app-image-lightbox [image]="activeLightbox()" (closed)="activeLightbox.set(null)" />
    } @else {
      <section class="max-w-3xl mx-auto px-lg md:px-xl py-4xl text-center flex flex-col items-center gap-md">
        <h1 class="font-headline text-headline-lg text-ink">Project Not Found</h1>
        <p class="font-body text-body-lg text-ink-2">
          The requested case study could not be found. Browse all selected works below.
        </p>
        <a
          routerLink="/works"
          class="inline-flex items-center justify-center gap-sm px-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90"
        >
          Back to Works
        </a>
      </section>
    }
  `,
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')));

  protected readonly project = computed(() => {
    const currentSlug = this.slug();
    return PROJECTS.find((p) => p.slug === currentSlug) ?? null;
  });

  protected readonly coverFailed = signal(false);
  protected readonly failedGallery = signal<Record<number, boolean>>({});
  protected readonly activeLightbox = signal<LightboxImage | null>(null);

  protected openLightbox(src: string, alt: string, title?: string, caption?: string): void {
    this.activeLightbox.set({ src, alt, title, caption });
  }

  protected markGalleryFailed(index: number): void {
    this.failedGallery.update((prev) => ({ ...prev, [index]: true }));
  }
}
