import { Injectable, NgZone } from '@angular/core';
import { Subject } from 'rxjs';
import { LocalStorageService } from './local-storage.service';
import { StorageKeys } from '../utils/Constantes';

@Injectable({
  providedIn: 'root'
})
export class SessionTimerService {

  private sessionExpirationTime = 12 * 60 * 60 * 1000; // 12 horas en milisegundos
  private idleState$: Subject<boolean> = new Subject<boolean>();
  sessionTimer: any;

  constructor(private ngZone: NgZone) {}

  private initIdleState(): void {
    if (!this.idleState$ || this.idleState$.closed) {
      this.idleState$ = new Subject<boolean>();
    }
  }

  startSessionWatcher(sessionExpirationTime: number) {
    const loginTime = Date.now();
    let sessionTimeStoraged = LocalStorageService.GetLocalStorage(StorageKeys.SESSION_START_TIME);
    if (sessionTimeStoraged === '') {
      LocalStorageService.SetLocalStorage(StorageKeys.SESSION_START_TIME, loginTime.toString());
    }
    console.log('Hora de inicio de sesión guardada:', new Date(loginTime));  

    this.sessionExpirationTime = sessionExpirationTime;
    this.setSessionExpirationTimer();
    this.initIdleState();
  }

  private setSessionExpirationTimer() {
    let sessionExpirationTimeInMilliseconds = this.sessionExpirationTime * 60 * 60 * 1000;

    const sessionStartTime = parseInt(LocalStorageService.GetLocalStorage(StorageKeys.SESSION_START_TIME) || '0', 10);
    const remainingTime = sessionExpirationTimeInMilliseconds - (Date.now() - sessionStartTime);
    console.log('Tiempo restante de la sesión:', remainingTime);

    if (remainingTime <= 0) {
      this.logout();
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.sessionTimer = setTimeout(() => {
        this.logout();
      }, remainingTime);
    });

    console.log(`Sesión activa. Tiempo restante hasta la expiración: ${remainingTime / (60 * 60 * 1000)} horas`);
  }

  logout() {
    this.idleState$.next(true);
    LocalStorageService.RemoveLocalStorage(StorageKeys.SESSION_START_TIME);
    console.log('La sesión ha expirado. El usuario ha sido deslogueado.');
  }

  get idleState() {
    return this.idleState$.asObservable();
  }

  stopWatching() {
    this.idleState$.next(false);
    this.idleState$.unsubscribe();
    console.log('Temporizador y suscripciones limpiados');
  }
}