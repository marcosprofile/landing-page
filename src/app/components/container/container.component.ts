import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-container',
    imports: [],
    templateUrl: './container.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './container.component.css'
})
export class ContainerComponent {
  @Input() fundo: string = ''
}
