import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { SliderComponent } from '../slider/slider.component';
import { LinkComponent } from '../link/link.component';

@Component({
    selector: 'app-header',
    imports: [
        ButtonComponent,
        SliderComponent,
        LinkComponent
    ],
    templateUrl: './header.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './header.component.css'
})
export class HeaderComponent {

}
