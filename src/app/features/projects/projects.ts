import { ChangeDetectionStrategy, Component } from '@angular/core';
import { pivotEngine } from '../../core/pivot-engine';
import { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { Architecture } from './architecture';
import { MessageLifecycle } from './message-lifecycle';

@Component({
  selector: 'app-projects',
  imports: [Architecture, Icon, MessageLifecycle, Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  // The research prototype stands on its own, outside the employer project links.
  protected readonly projects = [...portfolio.projects, pivotEngine].map((project) => ({
    ...project,
    caseStudies: [
      project.caseStudy,
      ...('additionalCaseStudies' in project ? project.additionalCaseStudies : []),
    ],
  }));
  protected readonly repositories = portfolio.personal.repositories;
}
