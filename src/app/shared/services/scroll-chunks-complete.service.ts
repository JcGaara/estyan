import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { HOME_APPLICATION_SCROLL } from '../utils/Constantes';

@Injectable({
  providedIn: 'root'
})
export class ScrollChunksCompleteervice {
  private sharedVariableSubject = new BehaviorSubject<any>({HOME_APPLICATION_SECTION:HOME_APPLICATION_SCROLL.DEFAULT,IS_COMPLETE:false});
     
  sharedVariable$ = this.sharedVariableSubject.asObservable().pipe(
    distinctUntilChanged((prev, curr) => prev.HOME_APPLICATION_SECTION === curr.HOME_APPLICATION_SECTION)
  );

  updateSharedVariable(HOME_APPLICATION_SECTION:string,IS_COMPLETE:boolean) {
    this.sharedVariableSubject.next({HOME_APPLICATION_SECTION,IS_COMPLETE});
  } 
  
}
