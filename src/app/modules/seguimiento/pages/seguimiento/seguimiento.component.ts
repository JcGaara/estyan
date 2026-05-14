import { animate, style, transition, trigger } from '@angular/animations';
import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { BackService } from 'src/app/shared/services/back.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { ModalDreamComponent } from '../../components/modal-dream/modal-dream.component';
import { SeguimientoService } from '../../services/seguimiento.service';
import { CampaginsChunksCompleteService } from 'src/app/shared/services/campaginsChunksCompleteService';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { IBreadCrumd } from 'src/app/shared/models/ui';
import { ScreenService } from 'src/app/shared/services/iu';
import { ProjectionService } from 'src/app/shared/services/api';
interface DATA {
  code: string;
  rank: string;
  title: string;
  statusRank: string;
  from: string;
  week: string;
  isUrlCamp: boolean;
  inShowTabs: boolean;
};
const enterTransition = transition(':enter', [
  style({
    opacity: 0
  }),
  animate('1s ease-in', style({
    opacity: 1
  }))
]);

const leaveTrans = transition(':leave', [
  style({
    opacity: 1
  }),
  animate('1s ease-out', style({
    opacity: 0
  }))
])

const fadeIn = trigger('fadeIn', [
  enterTransition
]);

const fadeOut = trigger('fadeOut', [
  leaveTrans
]);

@Component({
  selector: 'app-seguimiento',
  templateUrl: './seguimiento.component.html',
  styleUrls: ['./seguimiento.component.scss'],
  animations: [fadeIn, fadeOut],
  standalone: false
})

export class SeguimientoComponent implements OnInit, OnDestroy {
  get isUserDirProp() { return (this.profileService.userData.Rank >= 70 ? true : false) }
  public readonly authService = inject(AuthService);
  public readonly seguimientoService = inject(SeguimientoService);
  public readonly dataLayerService = inject(DataLayerService);
  public readonly homeService = inject(HomeService);
  public readonly translate = inject(TranslateService);
  public readonly lastUpdateService = inject(LastUpdateService);
  public readonly personalGroupService = inject(GrupoPersonalService);
  private readonly backService = inject(BackService);
  public readonly profileService = inject(ProfileService);
  private readonly modalService = inject(NgbModal);
  public readonly campaginsChunksCompleteervice = inject(CampaginsChunksCompleteService);
  public readonly detalleService = inject(DetalleService);
  private readonly screenService = inject(ScreenService);
  public readonly projectionService = inject(ProjectionService);

  private subscriptionEvenCampaign!: Subscription;
  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();

  currentClickCampaign: string = "";
  bread: IBreadCrumd[] = [{ label: "mi campaña", url: "", pos: 0 }];
  isUserDir = signal(this.profileService.userData.Rank >= StorageKeys.RANK_DIR_JNR);
  isShowTabs = computed(() => this.isUserDir() || (!this.isUserDir() && this.screenService.isMobile()));
  sendDataConsultoraDetalle = signal<DATA>({} as DATA);
  loadingDream = signal<boolean>(true);

  horaLastUpdate = computed(() => this.lastUpdateService.lastUpdateDate ? this.lastUpdateService.lastUpdateDate.fo : "");
  week = computed(() => this.projectionService.showAlertDreamAsideCurrentCamp());

  async ngOnInit() {
    let campanings = this._ngGetFormatCurrentDate();
    this.ngChangeCampaign(campanings[0]);

    this.campaginsChunksCompleteervice.changeEventCampaign$.pipe(takeUntil(this.unsubscribe$)).subscribe((res: any) => {
      this.currentClickCampaign = res;
      if (this.detalleService.selectedCampaign != undefined) {
        let flagCampaign = this.detalleService.selectedCampaign.flagCampaign
        let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name)
        this.dataLayerService.logEventButtomCampaign("event_click_pestanas_campanha", flagCampaign, contentPage, this.detalleService.codigo, this.detalleService.name)
      }
    })

    this.seguimientoService.clear();
    this.homeService.step = 0;
    this.backService.showBack = false;
    this.homeService.getHomeCampaign();

    this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {
      this.loadingDream.set(true);
      let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.SEGUIMIENTO_DATA) || "{}";
      if (res.lastUpdateChange || jsonData === "{}") {
        await this.seguimientoService.getDataSeguimientoBackend();
      } else {
        this.seguimientoService.getDataFromLocalStorage();
      }
      this.loadingDream.set(false);
    });

    this.sendDataConsultoraDetalle.set({
      code: this.authService.getUserCode(),
      rank: this.profileService.userData.Rank,
      title: this.profileService.userData.TitleCode,
      statusRank: this.profileService.userData.StatusRank,
      from: 'seguimiento',
      week: this.homeService.week,
      isUrlCamp: true,
      inShowTabs: this.isShowTabs(),
    })
  }

  ngChangeCampaign(campaignEvent: any) {
    if (campaignEvent) this.campaginsChunksCompleteervice.ngChangeTrackingEventCampaign(campaignEvent);
  }

  ngOnDestroy() {
    this.lastUpdateSubscription?.unsubscribe();
    this.subscriptionEvenCampaign?.unsubscribe();
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    // this.mediaQuery.removeEventListener('change', this.onChange);
  }

  openModalDream($event: Event) {
    $event.preventDefault();
    this.dataLayerService.logEvent("event_click_ventana_editar_sueno", "Ventana_editar_sueno", "/mi-campanha-actual",);
    if (!this.authService.isStaff()) {
      this.modalService.open(ModalDreamComponent, { centered: true });
    }
  }

  _ngGetFormatCurrentDate() {
    const campaignUserAll = this.profileService.periodsCampaigns;
    const campaignArray = campaignUserAll.map((item: any) => {
      const itemCampaign = item.split('_');
      const displayName = itemCampaign[0].replace('C0', 'C');
      const previousCampaign = campaignUserAll[1];
      return {
        displayName,
        key: item,
        flagCampaign: item === campaignUserAll[0] ? "current" : (item === previousCampaign ? "previous" : "previous_previous"),
      }
    })
    return campaignArray;
  }

}
