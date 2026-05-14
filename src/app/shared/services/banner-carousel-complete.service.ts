import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { BANNER_TYPES } from '../utils/Constantes';

@Injectable({
  providedIn: 'root'
})
export class BannerCarouseCompleteService {
  private sharedVariableSubject = new BehaviorSubject<any>({BANNER_TYPES_SECTION:BANNER_TYPES.DEFAULT,IS_COMPLETE:false});
     
  sharedVariable$ = this.sharedVariableSubject.asObservable().pipe(
    distinctUntilChanged((prev, curr) => prev.BANNER_TYPES_SECTION === curr.BANNER_TYPES_SECTION)
  );

  updateSharedVariable(BANNER_TYPES_SECTION:string,IS_COMPLETE:boolean) {
    this.sharedVariableSubject.next({BANNER_TYPES_SECTION,IS_COMPLETE});
  } 
  
}
