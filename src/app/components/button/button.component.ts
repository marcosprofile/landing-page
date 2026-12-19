import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-button',
    imports: [],
    templateUrl: './button.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() nome: string = ''
  @Input() tipo: string = ''
}
