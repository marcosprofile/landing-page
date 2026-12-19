import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-link',
    imports: [],
    templateUrl: './link.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './link.component.css'
})
export class LinkComponent {
  @Input() link: string = ''
  @Input() tipo?: string = ''
  @Input() nome: string = ''
}
