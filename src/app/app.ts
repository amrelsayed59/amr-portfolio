import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolio } from './core/portfolio';
import { Header } from './shared/header';
import { Home } from './features/home/home';
import { Career } from './features/career/career';
import { Projects } from './features/projects/projects';
import { Icon } from './shared/icon';
import { Reveal } from './shared/reveal';
import { SocialLinks } from './shared/social-links';

@Component({
  selector: 'app-root',
  imports: [Header, Home, Career, Projects, Icon, Reveal, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly approach = portfolio.approach;
  protected readonly principles = ['target', 'cube', 'gauge', 'git'] as const;
  protected readonly education = portfolio.education;
  protected readonly profile = portfolio.personal;
  protected readonly phoneHref = 'tel:' + this.profile.phone.replaceAll(' ', '');
  protected readonly invitation = this.profile.contactHeadline.split('? ');
}
