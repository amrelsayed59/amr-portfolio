import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { portfolio } from '../../core/portfolio';
import { Icon } from '../../shared/icon';

type Flow = (typeof portfolio.projects)[number]['architecture']['flows'][number];

@Component({
  selector: 'app-messaging-flow',
  imports: [Icon],
  templateUrl: './messaging-flow.html',
  styleUrl: './messaging-flow.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagingFlow {
  readonly flow = input.required<Extract<Flow, { kind: 'realtime' }>>();
}
