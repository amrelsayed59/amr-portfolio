import { ChangeDetectionStrategy, Component } from '@angular/core';
import { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-projects',
  imports: [Icon, Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly projects = portfolio.projects;
  protected readonly repositories = portfolio.personal.repositories;
}
