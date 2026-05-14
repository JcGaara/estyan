import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'ynb-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  imports: [CommonModule],
  standalone: true
})
export class NotificationComponent {
  radius = input<string>('8px');
  padx = input<string>('12px');
  pady = input<string>('8px');
  font = input<string>('12px');
  align = input<string>('center');
  text = input<string>('');
  theme = input<string>('');
  icon = input<string | null>(null);
  iconColor = input<string>('');
  goal = input<boolean>(false);
  textColor = input<string>('#1c1f28');
}
