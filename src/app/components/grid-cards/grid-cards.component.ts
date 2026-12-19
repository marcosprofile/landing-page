import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-grid-cards',
    imports: [],
    templateUrl: './grid-cards.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './grid-cards.component.css'
})
export class GridCardsComponent {
  @Input() grid: string = ''
}
