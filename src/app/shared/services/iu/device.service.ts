import { computed, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DeviceService {
  readonly isMobileDevice = computed(() => {
    if (typeof navigator === 'undefined') return false;

    const ua = navigator.userAgent.toLowerCase();
    return /android|iphone|ipad|ipod/.test(ua);
  });

  readonly isIOS = computed(() => {
    if (typeof navigator === 'undefined') return false;
    return /iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase());
  });

  readonly isAndroid = computed(() => {
    if (typeof navigator === 'undefined') return false;
    return /android/.test(navigator.userAgent.toLowerCase());
  });

  readonly canUseNativeShare = computed(() => {
    if (typeof navigator === 'undefined') return false;
    return (this.isMobileDevice() && typeof navigator.share === 'function');
  });
}
