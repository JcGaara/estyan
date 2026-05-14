import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { HOME_APPLICATION_SCROLL } from '../utils/Constantes';

@Injectable({
  providedIn: 'root'
})
export class ScrollChunksHomeService {
  private sharedVariableSubject = new BehaviorSubject<any>({HOME_APPLICATION_SECTION:HOME_APPLICATION_SCROLL.DEFAULT,IS_SHOW:false,IS_FIRST_LOADER:false});
     
  sharedVariable$ = this.sharedVariableSubject.asObservable().pipe(
    distinctUntilChanged((prev, curr) => prev.HOME_APPLICATION_SECTION === curr.HOME_APPLICATION_SECTION)
  );

  updateSharedVariable(HOME_APPLICATION_SECTION:string,IS_SHOW:boolean,IS_FIRST_LOADER:boolean=false) {
    this.sharedVariableSubject.next({HOME_APPLICATION_SECTION,IS_SHOW,IS_FIRST_LOADER});
  } 
  
}
