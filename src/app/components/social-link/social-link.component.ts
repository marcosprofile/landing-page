import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-social-link',
    imports: [],
    templateUrl: './social-link.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './social-link.component.css'
})
export class SocialLinkComponent {
  @Input() link: string = ''
  @Input() url: string = ''
  @Input() rede: string = ''
}
