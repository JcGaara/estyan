import { Component, effect, inject, OnDestroy, signal } from '@angular/core';
import { ToastUiService } from '../../services/iu';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-toastui',
  imports: [IconComponent],
  templateUrl: './toastui.component.html',
  styleUrl: './toastui.component.scss',
  standalone: true
})
export class ToastUiComponent implements OnDestroy{
  private readonly service = inject(ToastUiService);

  private timer?: number;
  toast = this.service.toast;
  forceClose = this.service.forceClose;
  state = signal<'open' | 'closing'>('open');

  constructor() {
    effect(() => {
      const t = this.toast();
      if (!t) return;
      this.state.set('open');
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        this.close();
      }, t.duration);
    });

    effect(() => {
      if (this.forceClose() && this.toast()) {
        this.close();
      }
    });
  }

  close() {
    if (this.state() === 'closing') return;
    clearTimeout(this.timer); 
    this.state.set('closing');

    setTimeout(() => {
      this.service.close();
      this.service.consumeNext();
    }, 200);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
