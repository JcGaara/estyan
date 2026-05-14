import { Injectable, signal } from '@angular/core';
import { ToastUi, ToastUiType } from '../../models/ui';

@Injectable({
  providedIn: 'root',
})
export class ToastUiService {
  toast = signal<ToastUi | null>(null);
  next = signal<ToastUi | null>(null);
  forceClose = signal(false);

  success(message: string, options?: { duration?: number }) {
    this.show(message, 'success', options?.duration);
  }

  private show(message: string, type: ToastUiType, duration = 3000) {
    const newToast: ToastUi = { message, type, duration };
    if (this.toast()) {
      this.next.set(newToast);
      this.forceClose.set(true);
    } else {
      this.toast.set(newToast);
    }
  }

  close() {
    this.toast.set(null);
    this.forceClose.set(false);
  }

  consumeNext() {
    const t = this.next();
    this.next.set(null);
    if (t) this.toast.set(t);
  }
}
