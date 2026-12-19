import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ContainerComponent } from '../../components/container/container.component';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
    selector: 'app-sixth',
    imports: [
        ContainerComponent,
        ButtonComponent
    ],
    templateUrl: './sixth.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './sixth.component.css'
})
export class SixthComponent {

}
