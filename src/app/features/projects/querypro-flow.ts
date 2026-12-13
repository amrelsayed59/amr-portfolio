import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';

type Flow = (typeof portfolio.projects)[number]['architecture']['flows'][number];

@Component({
  selector: 'app-querypro-flow',
  imports: [Icon],
  templateUrl: './querypro-flow.html',
  styleUrl: './querypro-flow.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QueryProFlow {
  readonly flow = input.required<Extract<Flow, { kind: 'querypro' }>>();
}
