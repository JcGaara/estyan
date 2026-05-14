import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScreenService {
  // Mobile < 768 | Tablet <> 768 – 1023 | Desktop ≥ 1024
  private mqMobile?: MediaQueryList;
  private mqTablet?: MediaQueryList;
  readonly isMobile = signal(false);
  readonly isTablet = signal(false);
  readonly isDesktop = signal(true);

  constructor() {
    if (typeof window === 'undefined') return;
    this.mqMobile = window.matchMedia('(max-width: 767px)');
    this.mqTablet = window.matchMedia('(min-width: 768px) and (max-width: 1023px)');
    // Inicial
    this.update();
    // Listeners
    this.mqMobile.addEventListener('change', () => this.update());
    this.mqTablet.addEventListener('change', () => this.update());
  }

  private update() {
    const isMobile = this.mqMobile!.matches;
    const isTablet = this.mqTablet!.matches;

    this.isMobile.set(isMobile);
    this.isTablet.set(isTablet);
    this.isDesktop.set(!isMobile && !isTablet);
  }
}