import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

interface Scenario {
  title: string;
  steps: readonly string[];
}

@Component({
  selector: 'app-message-lifecycle',
  templateUrl: './message-lifecycle.html',
  styleUrl: './message-lifecycle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageLifecycle {
  readonly scenarios = input.required<readonly Scenario[]>();
  protected readonly selected = signal(0);
}
