import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BrowserService {
  applyBrowserClass() {
    const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');
    document.body.classList.add(isFirefox ? 'is-firefox' : 'not-firefox');
  }
}