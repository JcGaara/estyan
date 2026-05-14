import { Injectable, NgZone } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IdlerTimerService {

  private idleTimer: any;
  private idleState$: Subject<boolean> = new Subject<boolean>();
  public idleTimeInMinutes: number = 0;
  //private resetCount: number = 0; // Contador de reinicios del temporizador
  //private idleSecondsCounter: number = 0; // Contador de segundos de inactividad
  //private idleIntervalSubscription: Subscription | null = null;

  constructor(
    private ngZone: NgZone
  ) { }

  private initIdleState(): void {
    if (!this.idleState$ || this.idleState$.closed) {
      this.idleState$ = new Subject<boolean>();
    }
  }

  startWatching(idleTime: number) {
    this.idleTimeInMinutes = idleTime;
    // console.log(`Temporizador de inactividad iniciado. Tiempo de inactividad: ${this.idleTimeInMinutes} minutos`);
    // this.idleTimeInMinutes = 1; //only testing
    
    this.resetTimer();
    this.interceptDataLayer();
    this.initIdleState();
  }

  private resetTimer() {
    const idleTimeoutInMilliseconds = this.idleTimeInMinutes * 60 * 1000;
    clearTimeout(this.idleTimer);
    
    // this.resetCount++;
    // console.log(`Temporizador reiniciado. Número de reinicios: ${this.resetCount}`);

    // if (this.idleIntervalSubscription) {
    //   this.idleIntervalSubscription.unsubscribe();
    // }

    // this.idleIntervalSubscription = interval(1000).subscribe(() => {
    //   this.idleSecondsCounter++;
    //   console.log(`Segundos de inactividad: ${this.idleSecondsCounter}`);
    // });
    // console.log(`Temporizador de inactividad reiniciado en ${this.idleSecondsCounter / 60} minutos`);
    this.ngZone.runOutsideAngular(() => {
      this.idleTimer = setTimeout(() => {
        this.logout();
      }, idleTimeoutInMilliseconds);
    });
  }

  logout() {
    this.idleState$.next(true); 
    // if (this.idleIntervalSubscription) {
    //   this.idleIntervalSubscription.unsubscribe();
    // }
  }

  get idleState() {
    return this.idleState$.asObservable();
  }

  // Interceptar los eventos de `dataLayer.push`
  private interceptDataLayer(): void {
    window.dataLayer = window.dataLayer || [];
    const originalDataLayerPush = window.dataLayer.push;

    window.dataLayer.push = (...args: any[]) => {
      console.log("Interceptando dataLayer push:", args);
      args.forEach(event => {
        // if (event.event === 'content_view') {
          console.log('Evento de clic en botón detectado en dataLayer');
          //this.idleSecondsCounter = 0; 
          this.resetTimer(); 
        // }
      });
      return originalDataLayerPush.apply(window.dataLayer, args);
    };
  }

  stopWatching() {
    clearTimeout(this.idleTimer);
    this.idleTimer = null;
    this.idleState$.next(false);
    //this.idleSecondsCounter = 0;
    this.idleState$.unsubscribe();
    //this.resetCount = 0;
    // if (this.idleIntervalSubscription) {
    //   this.idleIntervalSubscription.unsubscribe();
    //   this.idleIntervalSubscription = null;
    // }
    console.log('Temporizador y suscripciones limpiados');
  }
}
