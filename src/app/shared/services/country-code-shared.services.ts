import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CountryCodeSharedServices {
  private sharedVariableSubject = new BehaviorSubject<string>('');
     
  sharedVariable$ = this.sharedVariableSubject.asObservable();

  updateSharedVariable(countryCode:string) {
    this.sharedVariableSubject.next(countryCode);
  } 
  
}