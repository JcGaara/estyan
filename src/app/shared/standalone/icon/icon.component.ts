import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  standalone: true
})
export class IconComponent {
  loading = input<boolean>(false);
  src = input<string>();
  name = input<string>();
  size = input<number>(16);
  color = input<string>('currentColor');

  iconUrl = computed(() => {
    const src = this.src() ?? (this.name() ? `icons/${this.name()}.svg` : null);
    return src || '';
  });
}
