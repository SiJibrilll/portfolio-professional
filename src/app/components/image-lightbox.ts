import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface LightboxImage {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

@Component({
  selector: 'app-image-lightbox',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (image(); as img) {
      <div
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="img.title || img.alt"
        class="fixed inset-0 z-50 flex items-center justify-center p-md md:p-xl"
      >
        <button
          type="button"
          tabindex="-1"
          aria-label="Close preview backdrop"
          (click)="closed.emit()"
          class="absolute inset-0 w-full h-full bg-inverse/85 backdrop-blur-xs cursor-default"
        ></button>

        <div
          class="relative z-10 w-full max-w-5xl bg-surface rounded-xl border border-line overflow-hidden shadow-lg flex flex-col"
        >
          <div class="flex items-center justify-between gap-md px-lg py-md border-b border-line bg-surface">
            <div class="min-w-0">
              @if (img.title) {
                <h3 class="font-title text-title-md text-ink truncate">{{ img.title }}</h3>
              }
              @if (img.caption) {
                <p class="font-body text-body-sm text-ink-2 truncate">{{ img.caption }}</p>
              }
            </div>
            <button
              type="button"
              (click)="closed.emit()"
              aria-label="Close preview"
              class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-2 text-ink hover:bg-line transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <mat-icon class="text-[20px]! w-[20px]! h-[20px]! leading-[20px]!">close</mat-icon>
            </button>
          </div>
          <div class="bg-surface-2 max-h-[78vh] overflow-auto flex items-center justify-center p-sm md:p-md">
            <img
              [src]="img.src"
              [alt]="img.alt"
              referrerpolicy="no-referrer"
              class="w-full h-auto max-h-[72vh] object-contain rounded-sm"
            />
          </div>
        </div>
      </div>
    }
  `,
})
export class ImageLightbox {
  readonly image = input<LightboxImage | null>(null);
  readonly closed = output<void>();

  protected onEscape(): void {
    if (this.image()) {
      this.closed.emit();
    }
  }
}
