import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HiddeLoaderService {
  private sharedVariableSubject = new BehaviorSubject<boolean>(false);
     
  sharedVariable$ = this.sharedVariableSubject.asObservable().pipe(
    distinctUntilChanged((prev, curr) => prev === curr)
  );

  updateValueHidden(IS_LOADER:boolean) {
    this.sharedVariableSubject.next(IS_LOADER);
  } 
  
}
