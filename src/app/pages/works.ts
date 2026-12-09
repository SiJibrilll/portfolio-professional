import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PROJECTS, WORK_FILTERS, WorkFilter } from '../data/portfolio-data';

@Component({
  selector: 'app-works-page',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. Filter Chips — four chips -->
    <section class="max-w-6xl mx-auto px-lg md:px-xl pt-2xl pb-lg">
      <div role="group" aria-label="Filter works by discipline" class="flex flex-wrap items-center gap-sm">
        @for (filter of filters; track filter.value) {
          <button
            type="button"
            (click)="selectedFilter.set(filter.value)"
            [attr.aria-pressed]="selectedFilter() === filter.value"
            [class]="selectedFilter() === filter.value
              ? 'inline-flex items-center px-md py-2 rounded-full bg-primary-soft text-on-primary-soft border border-primary font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
              : 'inline-flex items-center px-md py-2 rounded-full bg-surface text-ink-2 border border-line font-label text-label-md transition-colors duration-150 hover:bg-surface-2 hover:text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'"
          >
            {{ filter.label }}
          </button>
        }
      </div>
    </section>

    <!-- 2. Card Grid — real projects -->
    <section class="max-w-6xl mx-auto px-lg md:px-xl pb-3xl">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
        @for (project of filteredProjects(); track project.slug) {
          <a
            [routerLink]="['/works', project.slug]"
            class="group bg-surface border border-line rounded-lg overflow-hidden flex flex-col h-full transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            @if (project.coverImage) {
              <div class="aspect-[16/9] w-full bg-surface-2 overflow-hidden border-b border-line">
                @if (!failedImages()[project.slug]) {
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
              </div>
            }

            <div class="p-lg flex flex-col gap-md flex-1">
              <header class="flex flex-col gap-xs">
                <div class="flex items-center justify-between gap-sm">
                  <span
                    [class]="project.highlightBadge
                      ? 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm whitespace-nowrap'
                      : 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-2 text-ink font-label text-label-sm whitespace-nowrap'"
                  >
                    {{ project.worksBadge }}
                  </span>
                  <span class="font-body text-body-sm text-ink-2 truncate">{{ project.organization }}</span>
                </div>
                <h2 class="font-title text-title-lg text-ink">{{ project.title }}</h2>
                <p class="font-body text-body-sm text-ink-2 text-pretty">{{ project.worksSummary }}</p>
              </header>

              <div class="mt-auto pt-sm border-t border-line flex items-center justify-between gap-sm">
                <span class="font-body text-body-sm text-ink-2 whitespace-nowrap">{{ project.timelineShort }}</span>
                <span class="font-label text-label-md text-ink group-hover:underline underline-offset-4 inline-flex items-center gap-xs whitespace-nowrap shrink-0">
                  <span>View Project</span>
                  <mat-icon class="text-[16px]! w-[16px]! h-[16px]! leading-[16px]!">arrow_forward</mat-icon>
                </span>
              </div>
            </div>
          </a>
        }
      </div>
    </section>
  `,
})
export class WorksPage {
  protected readonly filters = WORK_FILTERS;
  protected readonly selectedFilter = signal<WorkFilter>('all');
  protected readonly failedImages = signal<Record<string, boolean>>({});

  protected readonly filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    if (filter === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === filter);
  });

  protected markImageFailed(slug: string): void {
    this.failedImages.update((prev) => ({ ...prev, [slug]: true }));
  }
}
