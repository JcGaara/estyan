import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutCampaingService {
  stickyActive = signal(false);
}
