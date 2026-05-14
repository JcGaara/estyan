import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShowModalChangeRoute {
  private sharedVariableSubject = new BehaviorSubject<any>({ HOME_APPLICATION_SECTION: '', IS_SHOW: false });

  sharedVariable$ = this.sharedVariableSubject.asObservable()
  //elimina si es el mismo valor el antes y despues --> .pipe(   distinctUntilChanged((prev, curr) => prev.HOME_APPLICATION_SECTION === curr.HOME_APPLICATION_SECTION));
  updateSharedVariable(HOME_APPLICATION_SECTION: string, IS_SHOW: boolean) {
    this.sharedVariableSubject.next({ HOME_APPLICATION_SECTION, IS_SHOW });
  }

}
