import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  loadingSub: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  manualLoadingSub: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loadingMap: Map<string, boolean> = new Map<string, boolean>();
  _totalPercentage: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  totalPercentage$ = this._totalPercentage.asObservable();
  totalRequests = 0;
  completedRequests = 0;

  constructor() { }

  setLoading(loading: boolean, url: string): void {
    if (!url) {
      throw new Error('The request URL must be provided to the LoadingService.setLoading function');
    }

    if (loading === true) {
      this.loadingMap.set(url, loading);
      this.loadingSub.next(true);

      // Si empieza un nuevo ciclo, reiniciar desde 0
      if (this.totalRequests === 0 && this.completedRequests === 0) {
        this._totalPercentage.next(0);
      }
    } else if (loading === false && this.loadingMap.has(url)) {
      this.loadingMap.delete(url);
    }

    if (this.loadingMap.size === 0) {
      // Forzamos llegar a 100% de inmediato
      this._totalPercentage.next(100);
      
      // Dar un respiro visual al 100% antes de ocultar el loader y resetear contadores
      setTimeout(() => {
         this.loadingSub.next(false);
         this.totalRequests = 0;
         this.completedRequests = 0;
         this._totalPercentage.next(0); // Blanquear para la próxima vista
      }, 500);
    }
  }

  resetState(): void {
    this.loadingMap.clear()
    this.loadingSub.next(false);
  }

  showLoading(): void {
    this.loadingSub.next(false);
  }

  show(): void {
    this.manualLoadingSub.next(true);
  }

  hide(): void {
    this.manualLoadingSub.next(false);
  }
  
  updateTotalPercentage(percentage: number) {
    const currentPercentage = this._totalPercentage.value;

    if (percentage === 0) {
      this._totalPercentage.next(0);
    } else if (percentage === 100) {
      this._totalPercentage.next(100);
    } else if (percentage > currentPercentage) {
      this._totalPercentage.next(percentage);
    }
  }
}