import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ContainerComponent } from '../../components/container/container.component';
import { GridCardsComponent } from '../../components/grid-cards/grid-cards.component';
import { CardComponent } from '../../components/card/card.component';
import { TextoDestaqueComponent } from '../../components/texto-destaque/texto-destaque.component';

@Component({
    selector: 'app-third',
    imports: [
        ContainerComponent,
        GridCardsComponent,
        CardComponent,
        TextoDestaqueComponent
    ],
    templateUrl: './third.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './third.component.css'
})
export class ThirdComponent {

}
