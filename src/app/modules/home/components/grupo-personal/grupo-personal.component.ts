import { Component, Input, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { AuthService } from "src/app/modules/auth/auth.service";
import { ConstantesDataLayer } from "src/app/shared/utils/ConstantesDataLayer";
import { DataLayerService } from "src/app/shared/services/data-layer.service";

@Component({
    selector: 'app-grupo-personal',
    templateUrl: './grupo-personal.component.html',
    styleUrls: ['./grupo-personal.component.scss'],
    standalone: false
})
export class GrupoPersonalComponent implements OnInit {
  
  @Input() inactives: number = 0;
  @Input() debtors: number = 0;
  @Input() firstorder: number = 0;
  @Input() repeating: number = 0;
  @Input() debtorsExpireTodayQty: number = 0;
  @Input() debtorsExpireWeekQty: number = 0;
  @Input() debtorsExpireCampaignQty: number = 0;
  @Input() inactiveRetainQty: number = 0;
  @Input() active: number = 0;
  @Input() debtorsExpiredCampaignQty: number = 0;
  @Input() fenixQty: number = 10;
  @Input() nofirstorderQty: number = 10;
  @Input() winningStartQty: number = 0;
  @Input() phoenixQty: number = 0;
  @Input() celebrationQty: number = 0;
  @Input() isLoaded: boolean = false;

  constructor(
    public translate: TranslateService,
    public authService: AuthService,
    private router: Router,
    private dataLayerService:DataLayerService
  ) {
  }

  ngOnInit(): void {
  }

  get getPathPhoenix() {
    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_FENIX, "/inicio");
    return this.router.navigate([ConstantesDataLayer.URL_FENIX])
  }

  get getPathReactivar() {

    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_REACTIVAR, "/inicio");
    return this.router.navigate([ConstantesDataLayer.URL_REACTIVAR])
  }

  get getPathDeudas() {

    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_DEUDAS, "/inicio");

    return this.router.navigate([ConstantesDataLayer.URL_DEUDAS])
  }

  get getPathRetener() {


    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_RETENER, "/inicio");

    return this.router.navigate([ConstantesDataLayer.URL_RETENER])
  }

  get getPathInicioGanador() {

    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_INICIO_GANADOR, "/inicio");

    return this.router.navigate([ConstantesDataLayer.URL_INICIO_GANADOR])
  }

  get getPathSinPrimerPedido() {


    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_SIN_PRIMER_PEDIDO, "/inicio");

    return this.router.navigate([ConstantesDataLayer.URL_SIN_PRIMER_PEDIDO])
  }

  get getPathActivas() {

    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_SIN_PRIMER_PEDIDO, "/inicio");
    return this.router.navigate([ConstantesDataLayer.URL_ACTIVAS])
  }

  get getPathCelebraciones() {

    this.dataLayerService.logEventPage("content_view",ConstantesDataLayer.URL_CELEBRACIONES, "/inicio");

    return this.router.navigate([ConstantesDataLayer.URL_CELEBRACIONES])
  }

}
