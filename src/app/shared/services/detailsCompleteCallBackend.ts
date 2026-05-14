import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface DetailsState {
  counter: number;
  detail: any;
  key: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class DetailsCompleteCallBackend {
  private state = new BehaviorSubject<DetailsState>({
    counter: 0,
    detail: null,
    key: null
  });

  state$ = this.state.asObservable();

  increment(key:string,detail: any): void {
    const current = this.state.value;
    this.state.next({
      counter: current.counter + 1,
      detail,
      key
    });
  }

  reset(): void {
    this.state.next({
      counter: 0,
      detail: null,
      key: null
    });
  }

  getCurrent(): DetailsState {
    return this.state.value;
  }
}
