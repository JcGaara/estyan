import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { AuthService } from './../../auth.service';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';

@Component({
    selector: 'app-tyc',
    templateUrl: './tyc.component.html',
    styleUrls: ['./tyc.component.scss'],
    standalone: false
})
export class TycComponent {

  @Output() messageEvent = new EventEmitter<number>();
  
  status: boolean = false;

  constructor(
    public serviceAuth: AuthService,
    private route: Router,
    private _dataLayerService: DataLayerService,
    private router: Router, 
    public applicationInsightsService: ApplicationInsightsService,
  ) {

  }

  closeModal(): void {
    this.serviceAuth.stateModalTyC = false
    this.serviceAuth.logout()
    location.reload();
  }

  rejecting() {
    this._dataLayerService.logEvent("event_view", "No Acepto", "/terminos-y-condiciones");
    this.serviceAuth.stateModalTyC = false;
    this.serviceAuth.isTycRejected= true;

    this.messageEvent.emit(-1);

    const userCode: string = this.serviceAuth.getUserCode();
    const sessionId = this.applicationInsightsService.getSessionId();
    this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_TyCComponent_Reject_${userCode}_${sessionId}` });

    this.router.navigate(['/auth/logout']);
  }

  acceptTerminos() {
    this._dataLayerService.logEvent("event_view", "Acepto", "/terminos-y-condiciones");
    this.status = !this.status;

    this.serviceAuth.acceptTerminos().subscribe({
      next: (response) => {

        this.serviceAuth.setSessionStatus(StorageKeys.SESSION_STATUS_OK);

        this.serviceAuth.stateModalTyC = false;
        this.route.navigateByUrl('/inicio');
      },
      error: (e) => {
     
        this.serviceAuth.stateModalTyC = false
        this.serviceAuth.logout()
        location.reload();
      },

    })


    
  }

}

