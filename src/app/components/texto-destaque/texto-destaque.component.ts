import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-texto-destaque',
    imports: [],
    templateUrl: './texto-destaque.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './texto-destaque.component.css'
})
export class TextoDestaqueComponent {
  @Input() tag: string = ''
  @Input() titulo: string = ''
  @Input() subtitulo: string = ''
  @Input() class: string = ''
}
