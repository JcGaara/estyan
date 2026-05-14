import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { LoadingService } from '../../services/loading.service';

@Component({
    selector: 'app-spinner-overlay',
    imports: [CommonModule],
    templateUrl: './spinner-overlay.component.html',
    styleUrls: ['./spinner-overlay.component.scss']
})
export class SpinnerOverlayComponent {

  readonly manualVisible$: Observable<boolean> = this.loading.manualLoadingSub
    .pipe(map(v => !!v));

  readonly percentage$ = this.loading.totalPercentage$;

  constructor(private loading: LoadingService) {}
}
