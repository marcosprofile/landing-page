import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ContainerComponent } from '../../components/container/container.component';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
    selector: 'app-first',
    imports: [ContainerComponent, ButtonComponent],
    templateUrl: './first.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './first.component.css'
})
export class FirstComponent {

}
