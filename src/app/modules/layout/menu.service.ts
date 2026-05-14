import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private accordionToggleSource = new BehaviorSubject<string | null>(null);
  accordionToggle$ = this.accordionToggleSource.asObservable();

  // Método para alternar un acordeón específico
  toggleAccordion(id: string) {
    this.accordionToggleSource.next(id);
  }
}