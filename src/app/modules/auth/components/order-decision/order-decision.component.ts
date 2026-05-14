import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { AppConfig } from 'src/app/app.config';
import { ProfileService } from 'src/app/modules/layout/profile.service';


@Component({
    selector: 'app-order-decision',
    templateUrl: './order-decision.component.html',
    styleUrls: ['./order-decision.component.scss'],
    standalone: false
})
export class OrderDecisionComponent implements OnInit {

  urlPlaceOrder = "";
  applicationCodes =ApplicationCodes
  constructor(
    public serviceAuth: AuthService,
    private route: Router,
    private _dataLayerService: DataLayerService,
    private appConfig: AppConfig,
    public profileService: ProfileService, 
  ) {

  }
  ngOnInit(): void {
    let obj = this.appConfig.getConfig().countriesLogin.find((z: { value: any; }) => z.value == this.serviceAuth.getCountryCode().toLowerCase());
    this.urlPlaceOrder = obj.urlPlaceOrder;
  }

  goHome() {
    this.serviceAuth.setSessionStatus(StorageKeys.SESSION_STATUS_OK);
    
    this.serviceAuth.stateOrderDecisionMOdal = false;
    this._dataLayerService.logEvent("event_click_Ir_a_inicio", "pop_up_pedido", "/inicio");
    this.route.navigateByUrl('/inicio');
  }

  async goOrders($event:Event) {

    this._dataLayerService.logEvent("event_click_Ir_a_pedido", "pop_up_pedido", "/inicio");
    this.serviceAuth.setSessionStatus(StorageKeys.SESSION_STATUS_OK);

    this.serviceAuth.stateOrderDecisionMOdal = false;
    this.route.navigateByUrl('/inicio');
  }

}
