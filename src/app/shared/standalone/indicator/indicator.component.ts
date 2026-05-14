import { Component, computed, input, output } from '@angular/core';
import { BadgeComponent } from '../badge/badge.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'ynb-indicator',
  templateUrl: './indicator.component.html',
  styleUrls: ['./indicator.component.scss'],
  imports: [BadgeComponent, IconComponent],
  standalone: true
})
export class IndicatorComponent {
  text = input<string>('text');
  textMeta = input<string>('textMeta');
  textSuccess = input<string>('textSuccess');
  value = input<number>(0);
  metaValue = input<number>(0);
  inUrlRedirect = input<string>('');
  showRedirect = input<boolean>(false);
  showMeta = input<boolean>(false);
  onRedirect = output<string>();

  isMetaSuccess = computed(() => {
    return this.metaValue() > 0 && !(this.value() < this.metaValue()); 
  })
}
