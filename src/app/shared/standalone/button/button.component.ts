import { CommonModule } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  input,
  output,
} from '@angular/core';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'ynb-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  imports: [CommonModule],
  standalone: true
})
export class ButtonComponent {
  text = input<string>('');
  iconColor = input<string>('');
  icon = input<string>('');
  block = input<boolean>(false);
  iconRight = input<boolean>(false);
  disabled = input<boolean>(false);
  color = input<string>('');
  actionbtn = output<void>();
}
