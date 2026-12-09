import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-surface-2 border-t border-line py-2xl">
      <div class="max-w-6xl mx-auto px-lg md:px-xl flex flex-col gap-xl">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-xl max-w-2xl">
          <div class="flex flex-col gap-sm">
            <h3 class="font-title text-title-md text-ink">Based In</h3>
            <ul class="flex flex-col gap-xs font-body text-body-sm text-ink-2">
              <li><span>{{ profile.location }}</span></li>
              <li><span>{{ profile.educationLine }}</span></li>
              <li><span>{{ profile.availabilityLine }}</span></li>
            </ul>
          </div>
          <div class="flex flex-col gap-sm">
            <h3 class="font-title text-title-md text-ink">Direct Contact</h3>
            <ul class="flex flex-col gap-xs font-body text-body-sm text-ink-2">
              <li>
                <a [href]="'mailto:' + profile.email" class="hover:text-ink transition-colors duration-150">
                  {{ profile.email }}
                </a>
              </li>
              <li>
                <a
                  [href]="profile.linkedinUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hover:text-ink transition-colors duration-150"
                >
                  {{ profile.linkedinHandle }}
                </a>
              </li>
              <li>
                <a routerLink="/works" class="hover:text-ink transition-colors duration-150">
                  Selected Works
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="pt-lg border-t border-line">
          <p class="font-body text-body-sm text-ink-2">
            2026 {{ profile.fullName }}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly profile = PROFILE;
}
