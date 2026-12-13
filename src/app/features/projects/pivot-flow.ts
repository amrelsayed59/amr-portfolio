import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { pivotEngine } from '../../core/pivot-engine';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-pivot-flow',
  imports: [Icon],
  templateUrl: './pivot-flow.html',
  styleUrl: './pivot-flow.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PivotFlow {
  readonly flow = input.required<(typeof pivotEngine.architecture.flows)[number]>();
}
