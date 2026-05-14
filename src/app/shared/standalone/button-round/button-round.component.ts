import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'ynb-button-round',
  imports: [NgClass, IconComponent],
  templateUrl: './button-round.component.html',
  styleUrl: './button-round.component.scss',
  standalone: true,
  host: {
    '[class.full]': 'full()',
  }
})
export class ButtonRoundComponent {
  full = input<boolean>(false);
  typeBtn = input<'button' | 'reset' | 'submit'>('button');
  padX = input<string>('11px');
  padY = input<string>('12px');
  textSize = input<string>('14px');
  text = input<string>('');
  icon = input<string>('');
  iconName = input<string>('');
  type = input<string>('');
  iconOne = input<boolean>(false);
  loading = input<boolean>(false);
  inDisabled = input<boolean>(false);
  inPointerNone = input<boolean>(false);
  accion = output<void>();
}
