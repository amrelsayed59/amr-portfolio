import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-home',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly profile = portfolio.personal;
  protected readonly title = this.profile.title.slice(0, this.profile.title.lastIndexOf(' '));
  protected readonly emphasis = this.profile.title.slice(this.profile.title.lastIndexOf(' ') + 1);
  protected readonly stack = this.profile.specialization.split(' | ');
  protected readonly stats = portfolio.stats;
  protected readonly icons = ['case', 'code', 'layers', 'gauge', 'people'] as const;
}
