import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-career',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './career.html',
  styleUrl: './career.scss',
})
export class Career {
  protected readonly content = portfolio;
  protected readonly icons = ['code', 'layers', 'data', 'api', 'git'] as const;
}
