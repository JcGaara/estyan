import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-card-single-value',
    templateUrl: './card-single-value.component.html',
    styleUrls: ['./card-single-value.component.scss'],
    standalone: false
})
export class CardSingleValueComponent {
  _NOT_REQUEST='No solicitado';
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() description: string = '';
}
