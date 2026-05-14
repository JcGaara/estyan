import { Injectable } from '@angular/core';
import { Location } from '@angular/common';
import { BehaviorSubject, filter } from 'rxjs';
import { NavigationStart, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class BackService {

  showBack = false;
  isBack= false;

  private history: string[] = [];
  private backNavigationSubject = new BehaviorSubject<boolean>(false);
  backNavigation$ = this.backNavigationSubject.asObservable();
   

  constructor(
    private router: Router, private location: Location
  ) {

    this.router.events
    .pipe(filter(event => event instanceof NavigationStart))
    .subscribe((event: any) => {
      const navigationEvent = event as NavigationStart;

      if (this.isBackNavigation(navigationEvent.url)) {
        this.backNavigationSubject.next(true);
      
        this.history.pop(); // Remove the last entry since we're going back
      } else {
        this.backNavigationSubject.next(false);
        
      }
    });


    
  

  }

  public back() {
    this.isBack=true
    this.location.back();
    //this.showBack = false;
  }


  private isBackNavigation(url: string): boolean {
    return this.router.url.includes("/grupo-personal/detalle/") && url =="/grupo-personal"
  }

  public getHistory(): string[] {
    return this.history;
  }

}
