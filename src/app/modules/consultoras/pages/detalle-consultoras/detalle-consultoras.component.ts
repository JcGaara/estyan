import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { DetalleShortService } from '../../services/detalle-short.service';
import { CampaginsChunksCompleteService } from 'src/app/shared/services/campaginsChunksCompleteService';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { IBreadCrumd } from 'src/app/shared/models/ui';
import { BackService } from 'src/app/shared/services/back.service';

@Component({
  selector: 'app-detalle-consultoras',
  templateUrl: './detalle-consultoras.component.html',
  styleUrls: ['./detalle-consultoras.component.scss'],
  standalone: false
})
export class DetalleConsultorasComponent implements OnDestroy {
  private subscriptionEvenCampaign!: Subscription;
  currentClickCampaign: string = "";
  code: any = 0;
  name: any = "";
  from: any = "";
  cardName: any = "";
  content_name: string = "";
  content_page: string = "";
  content_page_with_name: string = "";
  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();

  previousUrl: IBreadCrumd = {} as IBreadCrumd;
  bread: IBreadCrumd[] = [];

  constructor(
    public dataLayerService: DataLayerService,
    public lastUpdateService: LastUpdateService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public profileService: ProfileService,
    public detalleShortService: DetalleShortService,
    public personalGroupService: GrupoPersonalService,
    public appConfig: AppConfig,
    public campaginsChunksCompleteervice: CampaginsChunksCompleteService,
    public detalleService: DetalleService,
    public backService: BackService,
  ) {
    this.previousUrl = this.getPreviousUrl;
    this.bread = [{ ...this.previousUrl }, { label: "Detalle", url: "", pos: 0 }];
  }

  async ngOnInit() {
    this.campaginsChunksCompleteervice.changeEventCampaign$.pipe(takeUntil(this.unsubscribe$)).subscribe((res: any) => {
      this.currentClickCampaign = res;

      if (this.detalleService.selectedCampaign) {
        let flagCampaign = this.detalleService.selectedCampaign.flagCampaign
        let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name)
        this.dataLayerService.logEventButtomCampaign("event_click_pestanas_campanha", flagCampaign, contentPage, this.detalleService.codigo, this.detalleService.name)
      }
    })

    this.detalleShortService.resetDetail();
    this.activatedRoute.paramMap.subscribe(async (parametros: ParamMap) => {

      this.code = parametros.get("code");
      this.cardName = parametros.get("cardname");

      if (this.code == '' || this.code == null) {
        this.router.navigate(['inicio']);
      }

      /** Si dieron Refresh a la pantalla de Detalle, Actualizamos variables de pantalla anterior - Inicio */
      let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_LIST) || "[]";
      if (jsonData === "[]") {
        await this.personalGroupService.getListGrupoPersonalBackend();
      } else {
        await this.personalGroupService.getDataGrupoPersonalFromLocalStorageAndPopulate();
      }
      /** Si dieron Refresh a la pantalla de Detalle, Actualizamos variables de pantalla anterior - Fin */

      this.activatedRoute.data.subscribe((data: any) => {
        this.from = data.from;
      });

    });
  }

  ngOnDestroy() {
    this.detalleShortService.resetDetail();
    this.lastUpdateSubscription?.unsubscribe();
    this.subscriptionEvenCampaign?.unsubscribe();
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  ngChangeCampaign(campaignEvent: any) {
    this.campaginsChunksCompleteervice.ngChangeTrackingEventCampaign(campaignEvent)
  }

  //#region BOTONES
  btnBack() {
    this.backService.back();
    // this.router.navigateByUrl(this.previousUrl.url);
  }
  //#endregion

  //#region LOGICA
  get getPreviousUrl(): IBreadCrumd {
    const auxUrl = this.router.url.split('/').filter(s => s).slice(0, -2).join('/');
    let auxLabel = auxUrl.split('/').reverse()[0].replaceAll("-", " ");
    if(auxLabel === 'deuda vencida') return {label: 'deudas', url: 'inicio/deudas', pos: 1}
    return { label: auxLabel, url: auxUrl, pos: 1 }
  }
  //#endregion
}
