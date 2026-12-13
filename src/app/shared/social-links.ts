import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolio } from '../core/portfolio';
import { Icon } from './icon';

@Component({
  selector: 'app-social-links',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer" aria-label="View LinkedIn profile">
      <app-icon name="linkedin" />
    </a>
    <a [href]="profile.github" target="_blank" rel="noopener noreferrer" aria-label="View GitHub profile">
      <app-icon name="github" />
    </a>
    <a [href]="'mailto:' + profile.email" aria-label="Email Amr">
      <app-icon name="mail" />
    </a>
  `,
  styles: [`
    :host { display: flex; align-items: center; }
    a {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      color: #c4cddd;
      font-size: 1.32rem;
      transition: color .2s, transform .2s;
    }
    a:hover { color: var(--blue); transform: translateY(-2px); }
  `],
})
export class SocialLinks {
  protected readonly profile = portfolio.personal;
}
