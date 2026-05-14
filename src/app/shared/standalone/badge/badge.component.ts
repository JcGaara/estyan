import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'ynb-badge',
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss'],
  imports: [CommonModule],
  standalone: true
})
export class BadgeComponent {
  text = input<string>('');
  theme = input<string>('');
  font = input<string>('12px');
  textColor = input<string>('#1C1F28');
  clase = input<string>('');
}
