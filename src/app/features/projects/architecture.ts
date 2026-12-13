import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import type { pivotEngine } from '../../core/pivot-engine';
import type { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';
import { MessagingFlow } from './messaging-flow';
import { PivotFlow } from './pivot-flow';
import { QueryProFlow } from './querypro-flow';

type ProjectDiagram = (typeof portfolio.projects)[number]['architecture'] | typeof pivotEngine.architecture;

@Component({
  selector: 'app-architecture',
  imports: [Icon, MessagingFlow, PivotFlow, QueryProFlow],
  templateUrl: './architecture.html',
  styleUrl: './architecture.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Architecture {
  readonly diagram = input.required<ProjectDiagram>();
  protected readonly selected = signal(0);
}
