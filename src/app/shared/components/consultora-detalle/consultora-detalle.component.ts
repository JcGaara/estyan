import { AfterViewInit, Component, computed, DestroyRef, ElementRef, inject, Input, OnChanges, OnDestroy, OnInit, signal, SimpleChanges, ViewChild } from '@angular/core';
import { firstValueFrom, forkJoin, Subject, Subscription, takeUntil } from 'rxjs';
import { LastUpdateService } from '../../services/last-update.service';
import { DetalleService } from '../../services/detalle.service';
import { CampaginsChunksCompleteService } from '../../services/campaginsChunksCompleteService';
import { StorageKeys } from '../../utils/Constantes';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { TranslateService } from '@ngx-translate/core';
import { ParametersService } from '../../services/parameters.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { DetailsCompleteCallBackend } from '../../services/detailsCompleteCallBackend';
import { LoadingService } from '../../services/loading.service';
import { HttpUrls } from '../../utils/ConstantesHttp';
import { LocalStorageService } from '../../services/local-storage.service';
import { DeniedNavigationUserService } from '../../services/denied-navigation-user';
import { CONSTANT_NAVIGATION } from '../../utils/constant-navigation';
import { DetalleShortService } from 'src/app/modules/consultoras/services/detalle-short.service';
import { DataLayerService } from '../../services/data-layer.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalEditMeta } from 'src/app/modules/seguimiento/components/modal-edit-meta/modal-edit-meta.component';
import { GoalResponse, GoalSaveRequest } from '../../models/define-goal-response';
import { ModalConfirmDataMetaComponent } from 'src/app/modules/seguimiento/components/modal-confirm-data-meta/modal-confirm-data-meta.component';
import { ModalViewAchievementComponent } from 'src/app/modules/seguimiento/components/modal-view-achievement/modal-view-achievement.component';
import { CardResponseDto } from '../../models/card-response-dto';
import { CommonUtils } from '../../utils/common-utils';
import { ROUTER_OUTLET_DATA } from '@angular/router';
import { ProjectionMapperService } from '../../services/mapper';
import { Router } from '@angular/router';
import { LayoutCampaingService } from '../../services/iu/layout-campaing.service';
import { ProjectionService } from '../../services/api';

@Component({
  selector: 'app-consultora-detalle',
  templateUrl: './consultora-detalle.component.html',
  styleUrls: ['./consultora-detalle.component.scss'],
  standalone: false,
})
export class ConsultoraDetalleComponent implements OnInit, OnChanges, OnDestroy, AfterViewInit {
  private readonly projectionMapperService = inject(ProjectionMapperService);
  getDataConsultoraDetalle = inject<any>(ROUTER_OUTLET_DATA);

  percentageModal = signal<any>(null);
  loadingDataDetail = signal(false);
  loadingLastUpdate = signal(false);
  loadingDataGoal = signal(true);
  listGoalData = signal<GoalResponse[]>([]);
  detailGoal = signal<GoalResponse | undefined>(undefined);
  campanha = signal<string>('');
  infoCardsHomePage: CardResponseDto = {} as CardResponseDto;
  isLastUpdateChangeSeg = signal(false);
  bonoQuadranteGanacia = signal(0);

  loadingVentas = computed(() => this.loadingDataDetail() || this.loadingLastUpdate() || this.loadingDataGoal());
  loadingActivas = computed(() => this.loadingDataDetail() || this.loadingLastUpdate() || this.loadingDataGoal());
  loadingMorosidad = computed(() => this.loadingDataDetail());
  loadingDeuda = computed(() => this.loadingDataDetail());
  loadingGanancia = computed(() => this.loadingDataDetail());
  loadingCuadrante = computed(() => this.loadingDataDetail() || this.loadingDataGoal());

  @Input() week: any = this.getDataConsultoraDetalle()?.week ?? '';
  @Input() code: number = this.getDataConsultoraDetalle()?.code ?? 0;
  @Input() title: string = this.getDataConsultoraDetalle()?.title ?? '';
  @Input() name: string = '';
  @Input() rank: number = this.getDataConsultoraDetalle()?.rank ?? 0;
  @Input() detail: any = '';
  @Input() statusRank: number = this.getDataConsultoraDetalle()?.statusRank ?? 0;
  @Input() isUrlCamp: boolean = this.getDataConsultoraDetalle()?.isUrlCamp ?? false;
  @Input() inShowTabs: boolean = this.getDataConsultoraDetalle()?.inShowTabs ?? false;
  @Input() from: string = this.getDataConsultoraDetalle()?.from ?? '';
  @Input() cardName: string = '';
  @Input() itemsCampaign: any[] = [];

  showVentaGrupoPersonal = false;
  showCreditoYanbal: boolean = false;
  showCardProductive: boolean = false;
  showActivaGrupoPersonal: boolean = false;
  showImpulsa = false;
  showSeguimientoGeneral = false;
  showKitDeBienvenida = false;
  showCuadrante = false;
  showIndiceMorosidad = false;
  showDeudaActual = false;
  showCampanaInactivas = false;
  firstEmit = true;

  currentClickCampaign: string = '';
  campanings: any[] = [];

  isTriggerChangeData: boolean = true;
  isCantRequestCreditFortTG: boolean = false;
  private utils = inject(CommonUtils);

  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();
  
  content_name: string = "";
  content_page: string = "";
  content_page_with_name: string = "";

  constructor(
    public lastUpdateService: LastUpdateService,
    public detalleService: DetalleService,
    public personalGroupService: GrupoPersonalService,
    public homeService: HomeService,
    public authService: AuthService,
    public translate: TranslateService,
    public parametersService: ParametersService,
    public profileService: ProfileService,
    public campaginsChunksCompleteService: CampaginsChunksCompleteService,
    public detailsCompleteCallBackend: DetailsCompleteCallBackend,
    public loading: LoadingService,
    public deniedNavigationUserService: DeniedNavigationUserService,
    public detalleShortService: DetalleShortService,
    public dataLayerService: DataLayerService,
    private router: Router,
    private modalService: NgbModal,
  ) {}

  projectionCampPrevius = computed(() => this.listGoalData().find(x => x.auxFlagCampaign === 'previous'));

  get isConsultant() {
    return this.detalleService?.detail;
  }

  get isCampaignInStorage() {
    return (this.detalleService.getDataFromLocalStorageExists(this.code, this.detalleService?.selectedCampaign?.key) !== '{}');
  }

  goalCompleted = computed(() => {
    if (
      Number(this.detailGoal()?.projectedSale) -
      Number(this.isConsultant?.gv) ===
      null ||
      isNaN(
        Number(this.detailGoal()?.projectedSale) -
        Number(this.isConsultant?.gv),
      )
    ) {
      return false;
    }
    return (
      Number(this.detailGoal()?.projectedSale) - Number(this.isConsultant?.gv) <
      0
    );
  });

  async ngOnInit() {
    this.homeService.getHomeDataFromLocalStorage();
    this.infoCardsHomePage = this.homeService.dataHome?.cards
      ? this.homeService.dataHome.cards
      : ({} as CardResponseDto);

    this.percentageModal.set(
      this.parametersService.parameters.filter(
        (x) =>
          x.group == 'PROJECTION_CAMP' &&
          (x.key == 'RETENIDAS' || x.key == 'REACTIVADAS'),
      ),
    );
    this.campanha.set(
      `C${this.homeService.currentcampaign?.campaign}_${this.homeService.currentcampaign?.year}_${this.homeService.currentcampaign?.weekCampaignNumber}`,
    );
    if (this.from !== 'seguimiento') {
      let jsonData = await this.detalleShortService.getDataFromLocalStorage(
        this.code,
      );
      if (jsonData == '{}')
        await this.detalleShortService.getDetailFromBackend(this.code);
      this.profileService.periodsCampaigns = this.detalleShortService.detail.periods;
      this.name = this.detalleShortService.getFullName()
      this.initDataLayer();
      this.SubscriptionLastUpdate();
    }
    else
      this.profileService.periodsCampaigns = this.profileService.userData.Periods;

    if (this.profileService.periodsCampaigns.length == 0) {
      const YEAR_CAMPAIGN = this.homeService.currentcampaign?.year;
      const NUMBER_CAMPAIGN = this.homeService.currentcampaign?.campaign
        .toString()
        .padStart(2, '0');
      const WEEK_CAMPAIGN =
        this.homeService.currentcampaign?.weekCampaignNumber;
      const FORMAT_CODE_CAMPAIGN = `C${NUMBER_CAMPAIGN}_${YEAR_CAMPAIGN}_${WEEK_CAMPAIGN}`;
      LocalStorageService.SetLocalStorage(
        StorageKeys.GP_CURRENT_LIST_CAMPAIGNS,
        FORMAT_CODE_CAMPAIGN,
      );
    }
    this.detailsCompleteCallBackend.reset();

    if (this.profileService.periodsCampaigns.length > 0) {
      this.campanings = this._ngGetFormatCurrentDate();
      this.detalleService.selectedCampaign = this.campanings[0];
      this.campaginsChunksCompleteService.ngGetCampaigns(this.campanings);
      this.campaginsChunksCompleteService.ngChangeEventCampaign(
        this.campanings[0].key,
      );
    }
    this.campaginsChunksCompleteService.changeTrackingEventCampaign$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((campaignKey: any) => {
        if (campaignKey) {
          this.ngChangeCampaign(campaignKey);

          let contentPage: any =
            this.dataLayerService.logEventBubbleContentPage(
              this.detalleService.from,
              this.detalleService.cardName,
              this.detalleService.name,
            );
          let flagCampaign = this.detalleService.selectedCampaign.flagCampaign;
          this.dataLayerService.logEventButtomCampaign(
            'event_click_pestanas_campanha',
            flagCampaign,
            contentPage,
            this.detalleService.codigo,
            this.detalleService.name,
          );
        }
      });

    this.detailsCompleteCallBackend.state$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((state: any) => {
        if (state.counter == 1) {
          this.loading.setLoading(
            false,
            HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL,
          );
          this.profileService.periodsCampaigns.forEach((item: any, index) => {
            if (index == 0) {
              return;
            }
            let jsonData = this.detalleService.getDataFromLocalStorageExists(
              this.code,
              item,
            );
            if (jsonData == '{}') {
              this.detalleService.getDetailFromBackend(this.code, item);
            }
          });
        }
        this.ngChangeCampaign(this.detalleService.selectedCampaign);
      });

    if (this.detalleService.detail?.code !== this.code) {
      this.detalleService.detail = null;
    }

    this.loading.setLoading(true, HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL);
    
    if (this.from !== 'seguimiento') {
      await this.updateData(null);
    } else {
      this.loadingLastUpdate.set(true);
      this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe({next: async (res: any) => {
            if (this.authService.isAndinoCountry() && this.firstEmit) {
              this.firstEmit = false;
              return;
            }

            this.loadingLastUpdate.set(false);
            this.isLastUpdateChangeSeg.set(!!res.lastUpdateChange);
            await this.updateData(res);
          },
          error: () => this.loadingLastUpdate.set(false),
        });
    }
  }

  ngOnDestroy(): void {
    this.lastUpdateSubscription?.unsubscribe();
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  clickDataLayer(event: any) {
    this.dataLayerService.logCardForCamp(
      'event_click_desplegable',
      event.target.innerText,
      '/mi-campanha-actual/',
      this.thiscamp(),
      this.detalleService.detail?.code,
      this.authService.getCountryCode(),
      this.detalleService.detail?.directorTitle,
    );
  }
  get payment() {
    return this.detalleService?.debtsPayments?.personal;
  }
  async updateData(res: any) {
    try {
      if (!this.authService.isAndinoCountry()) {
        let consultantCode = null;
        if (this.from === "grupo-personal" || this.from === "cards") {
          consultantCode = this.detalleShortService.detail?.codeIdentifier;
        }

        const request = await firstValueFrom(this.profileService.getRequestCreditBackend(consultantCode));
        const { data: dataCantRequestCredit } = request?.body as any;
        this.isCantRequestCreditFortTG = this._isRequestCredit(dataCantRequestCredit);
      }

      this.detalleService.consultant.rank = this.rank;
      this.detalleService.from = this.from;
      this.detalleService.cardName = this.cardName;

      this.currentClickCampaign = this.profileService.periodsCampaigns.length > 0 ? this.profileService.periodsCampaigns[0] : '';



      let jsonData = this.detalleService.getDataFromLocalStorageExists(this.code, this.currentClickCampaign);
      if ((res && res.lastUpdateChange) || jsonData == '{}') {
        this.loadingDataDetail.set(true);
        this.detalleService
          .getDetailFromBackend(this.code, this.currentClickCampaign)
          .then(() => {
            this.loadingDataDetail.set(false);
            this.getListGoalDataCamp();
          }).catch(() => this.loadingDataDetail.set(false));
      } else {
        this.detailsCompleteCallBackend.increment(
          this.currentClickCampaign,
          JSON.parse(jsonData),
        );
        this.getListGoalDataCamp();
      }

      /*
      let jsonDebtsData = await this.detalleService.getDebtsFromLocalStorage(this.code);
      if (res.lastUpdateChange || jsonDebtsData == "{}") {
        this.detalleService.getDebtsFromBackend(this.code)
      }*/

      let jsonDebtsPaymentsData =
        await this.detalleService.getDebtsPaymentsFromLocalStorage(this.code);
      if ((res && res.lastUpdateChange) || jsonDebtsPaymentsData == '{}') {
        this.detalleService.getDebtsPaymentsFromBackend(this.code);
      }
    } catch (err) {
      this.loading.setLoading(false, HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL);
    }
  }

  ngOnChanges(_changes: SimpleChanges) {
    this.detalleService.name = this.name;
  }

  get mrm() {
    return (
      this.parametersService.parameters.find(
        (param: any) => param.key === 'MRM_Amount',
      )?.value ?? 0
    );
  }

  thiscamp = signal('current');

  async ngChangeCampaign(eventCampaign: any) {
    let element = '';
    switch (eventCampaign.flagCampaign) {
      case 'current':
        element = 'camp-actual';
        break;
      case 'previous':
        element = 'camp-previa-1';
        break;
      case 'previous_previous':
        element = 'camp-previa-2';
        break;
    }
    this.thiscamp.set(element);
    this.dataLayerService.logEventELEMENT(
      'event_click_pestanas_campanha',
      element,
      '/mi-campanha-actual',
      this.detalleService.detail?.code,
      this.authService.getCountryCode(),
      this.detalleService.detail?.directorTitle,
    );
    if (eventCampaign) {
      this.currentClickCampaign = eventCampaign.key;
      this.detalleService.selectedCampaign = eventCampaign;
      this._ngGetDataByCampaign(this.currentClickCampaign);
      this.campaginsChunksCompleteService.ngChangeEventCampaign(
        this.currentClickCampaign,
      );
      this.detailGoal.set(
        this.listGoalData().find((x) => x.auxCodeCamp === eventCampaign.key),
      );
      this.validateShowBurbble();
    }
  }

  validateShowBurbble() {
    this.showCardProductive = this.detalleService.detail.mainStart >= StorageKeys.RANK_DIR_JNR;
    this.showActivaGrupoPersonal = this.detalleService.detail.mainStart >= StorageKeys.RANK_CEM && this.cardName != 'fenix';
    this.showCreditoYanbal = this.cardName !== 'fenix';
    this.showVentaGrupoPersonal = this.cardName != 'fenix';
    this.showImpulsa = false;
    this.showSeguimientoGeneral = false;
    this.showKitDeBienvenida = false;
    this.showCuadrante = this.detalleService.detail.mainStart >= StorageKeys.RANK_DIR_JNR && this.cardName != 'fenix';
    this.showCampanaInactivas = (this.from == 'grupo-personal' || this.from == 'cards') && this.cardName != 'fenix' && this.detalleService.detail?.inactiveCampCnt > 0 && this.detalleService.detail.lastOrderCampaign;
    this.showIndiceMorosidad = this.detalleService.detail.mainStart >= StorageKeys.RANK_CEMS && this.cardName != 'fenix';
    this.showDeudaActual = this.cardName != 'fenix';  //Desactivado temporalmente para piloto //if (this.cardName != 'fenix' && this.detalleService.detail.lastOrderCampaign)
    if (this.showIndiceMorosidad) {
      this.deniedNavigationUserService.updateRoleNavigationConfig('consultoras', CONSTANT_NAVIGATION.CONSULTORAS.CALCULO_IM);
    }
  }

  get showGanancia() {
    if (this.authService.isAssistant) {
      return false;
    }

    let showGanancia = this.parametersService.parameters?.find(
      (x: any) => x.key === StorageKeys.SHOW_GANANCIA,
    )?.valueBoolean;

    if (showGanancia === false || showGanancia) {
      return showGanancia;
    }

    let result = false;

    if (
      this.cardName != 'fenix' &&
      this.authService.isAssistant != true &&
      this.detalleService?.detail?.lastOrderCampaign
    ) {
      result = true;
    }
    return result;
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
        flagCampaign:
          item === campaignUserAll[0]
            ? 'current'
            : item === previousCampaign
              ? 'previous'
              : 'previous_previous',
      };
    });
    return campaignArray;
  }
  async _ngGetDataByCampaign(campaign: string) {
    await this.detalleService.getDataFromLocalStorage(this.code, campaign);
  }

  _isRequestCredit(data: any): boolean {
    let isCantRequestCredit = data?.canRequestCredit ?? false;
    /*if (this.authService.isStaff()) {
      isCantRequestCredit = false;
    }*/
    return isCantRequestCredit;
  }

  //#region SERVICIOS

  constGoalReuqest = signal(0);
  getListGoalDataCamp() {
    if (this.constGoalReuqest() > 0) return;
    if (this.isUrlCamp && this.detalleService.detail?.mainStart >= StorageKeys.RANK_DIR_JNR) {
      this.constGoalReuqest.update((x) => x + 1);
      this.loadingDataGoal.set(true);
      const auxRequests = this.campanings.map((x) => this.projectionService.getDataProjectionCacheServ(this.code.toString(), x.key, this.title.toUpperCase(), x.flagCampaign));
      forkJoin(auxRequests).subscribe({
        next: (response) => {
          this.listGoalData.set(response);
          this.detailGoal.set(response[0]);
          this.loadingDataGoal.set(false);
          this.validateShowModalLogro(this.detailGoal()!);
        },
        error: () => this.loadingDataGoal.set(false),
      });
    } else {
      this.loadingDataGoal.set(false);
    }
  }
  //#region

  //#region LOGICA
  validateShowModalLogro(inData: GoalResponse) {
    if(this.projectionMapperService.validateShowModalLogroFirstLoad(inData, this.rank, this.isUrlCamp, this.detalleService?.detail?.gv)) {
      this.openModalAchievement(true);
    }
  }

  upadteDataGoalPostSave(result: GoalResponse) {
    this.detailGoal.set(result);
    this.listGoalData()[0] = result;
  }
  //#endregion

  //#region MODALES
  // OVM ADD
  datos = signal<any>({});

  OpenModalEditMeta() {
    this.dataLayerService.logEventModal(
      'event_click_metas_editar',
      '/mi-campanha-actual/',
      this.detalleService.detail?.code,
      this.authService.getCountryCode(),
      this.detalleService.detail?.directorTitle,
    );
    this.datos.set({
      ...{ assistant: this.authService.isAssistant },
      ...{ staff: this.authService.isStaff() },
      ...{ mrm: this.mrm },
      ...{ week: this.week },
      ...{ rank: this.isConsultant?.mainStart },
      ...{ gp: this.isConsultant?.gv },
      ...{ symbol: this.isConsultant?.currencySymbol },
      ...{ currency: this.isConsultant?.currencyCode },
      ...{ GoalCompleted: this.goalCompleted() },
      ...{ campanings: this.campanings },
      ...{ percentage: this.percentageModal() },
      ...this.detailGoal(),
    });
    if (this.authService.isStaff()) return;

    const modalRef = this.modalService.open(ModalEditMeta, {
      ...this.projectionMapperService.getOptionsModalMeta(),
      beforeDismiss: () => {
        const auxData = modalRef.componentInstance.getDataNotSave as {dataRequest: GoalSaveRequest; dataResponse: GoalResponse; } | null;
        if (auxData && typeof auxData === 'object') this.openModalConfirmData(auxData.dataRequest, auxData.dataResponse);
        return true;
      },
    });
    modalRef.componentInstance.dataRecibida = this.datos;
    modalRef.componentInstance.inSales = this.detalleService?.detail?.gv;
    modalRef.componentInstance.dataCampaingKey = this.detalleService?.selectedCampaign?.key;

    modalRef.result
      .then((result: { action: string; response: GoalResponse | null }) => {
        if (result.action == 'save')
          this.upadteDataGoalPostSave(result.response!);
        else if (result.action === 'reached') this.openModalAchievement(false);
      })
      .catch(() => this.utils.notError);
  }

  openModalConfirmData(dataRequest: GoalSaveRequest, dataResponse: GoalResponse) {
    const modalRef = this.modalService.open(ModalConfirmDataMetaComponent, { ...this.projectionMapperService.getOptionsModalConfirm() });
    modalRef.componentInstance.dataGoalRequest = dataRequest;
    modalRef.componentInstance.dataGoalResponse = dataResponse;
    modalRef.componentInstance.dataCampaingKey = this.detalleService?.selectedCampaign?.key;
    modalRef.result
      .then((result: GoalResponse) => this.upadteDataGoalPostSave(result))
      .catch(() => this.utils.notError);
  }

  openModalAchievement(isRegisterFirstView: boolean) {
    const modalRef = this.modalService.open(ModalViewAchievementComponent, {
      ...this.projectionMapperService.getOptionsModalLogro(),
      beforeDismiss: () => {
        const auxData = modalRef.componentInstance.getStateRegisterViewUUID as string;
        if (auxData) this.detailGoal.update((x) => ({ ...x!, goalReachedUUID: auxData }));
        return true;
      }
    });
    modalRef.componentInstance.isRegisterFirstView = isRegisterFirstView;
    modalRef.componentInstance.inNameFileGoal = this.detailGoal()?.goalReachedFileName;
    modalRef.componentInstance.inIdProjection = this.detailGoal()?.id;
    modalRef.componentInstance.inUuidProjection = this.detailGoal()?.goalReachedUUID;
    modalRef.componentInstance.dataCampaingKey = this.detalleService?.selectedCampaign?.key;
  }
  //#region
  SubscriptionLastUpdate() {
    this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {
      let jsonData = await this.detalleShortService.getDataFromLocalStorage(this.code);

      if (res.lastUpdateChange || jsonData == "{}") {
        await this.detalleShortService.getDetailFromBackend(this.code);
      }

      if (this.detalleShortService.detail.code == '' || this.detalleShortService.detail.code == null) {
        this.router.navigate(['inicio']);
      }
      this.name = this.detalleShortService.getFullName()
      this.initDataLayer();
    });
  }  
  
  private initDataLayer() {
    const tmp_from = this.cardName ? this.cardName : this.from;
    this.dataLayerService.logEventPageDetalle(tmp_from, "content_view", this.detalleShortService.detail.name, this.detalleShortService.detail.name, this.detalleShortService.detail.titleCode, this.code.toString(), '' + this.detalleShortService.detail?.pv, '' + this.detalleShortService.detail?.totalDebt);
    this.content_name = this.dataLayerService.getContentNamePageDetalle(tmp_from, this.detalleShortService.detail.name);
    this.content_page = this.dataLayerService.getContentPagePageDetalle(tmp_from);
    this.content_page_with_name = this.dataLayerService.getContentPagePageDetalleWithName(tmp_from, this.detalleShortService.detail.name);
  }

  isSticky = signal(false);
  isFullWidth = signal(!this.isUrlCamp);
  @ViewChild('sentinel', { static: false }) sentinel!: ElementRef;
  private readonly layoutCampaingService = inject(LayoutCampaingService);
  private readonly projectionService = inject(ProjectionService);
  private readonly destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;

  ngAfterViewInit() {
    setTimeout(() => {
      this.initObserver();
    }, 0);
    this.destroyRef.onDestroy(() => this.observer?.disconnect());
  }

  initObserver() {
    this.observer?.disconnect();
    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.isSticky.set(!entry.isIntersecting);
        this.layoutCampaingService.stickyActive.set(this.isSticky());
      },
      {
        root: null,
        threshold: 0,
      }
    );
    this.observer.observe(this.sentinel.nativeElement);
  }
}

