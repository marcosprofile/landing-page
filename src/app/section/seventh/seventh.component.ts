import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ContainerComponent } from '../../components/container/container.component';
import { LinkComponent } from '../../components/link/link.component';
import { SocialLinkComponent } from '../../components/social-link/social-link.component';

@Component({
    selector: 'app-seventh',
    imports: [
        ContainerComponent,
        LinkComponent,
        SocialLinkComponent
    ],
    templateUrl: './seventh.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './seventh.component.css'
})
export class SeventhComponent {

}
