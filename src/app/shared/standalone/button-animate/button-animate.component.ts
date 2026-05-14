import { CommonModule } from '@angular/common';
import { Component, input, Input, output } from '@angular/core';

@Component({
  selector: 'ynb-button-animate',
  templateUrl: './button-animate.component.html',
  styleUrl: './button-animate.component.scss',
  standalone: true,
  imports: [CommonModule],
})
export class ButtonAnimateComponent {
  textDesktop = input<string>('');
  textMobile = input<string>('');
  animate = input<boolean | undefined>(false);
  showIcon = input<boolean | undefined>(true);
  detail = input<boolean | undefined>(false);
  actionButton = output<void>();
  // @Input() text: string = '';
  @Input() iconColor: string = '';
  @Input() icon: string = '';
  @Input() iconRight: boolean = false;
  @Input() btnmodal: boolean = false;
  // @Input() animate: boolean = false;
  @Input() disabled: boolean = false;
  @Input() color: string = '';
  // @Output() actionButton = new EventEmitter<string>();

  // evento() {
  //   this.actionButton.emit('¡Hola desde el hijo!');
  //   console.log('funciona button');
  // }
}
