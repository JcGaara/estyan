import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-card-header-image',
    templateUrl: './card-header-image.component.html',
    styleUrls: ['./card-header-image.component.scss'],
    standalone: false
})
export class CardHeaderImageComponent {
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() description: string = '';
  @Input() image: string = '';
  @Input() list: Array<any> = [];
  @Input() payments: any[] | undefined = [];
}
