import { Component, computed, ElementRef, inject, OnDestroy, OnInit, Renderer2, RendererFactory2, signal } from '@angular/core';
import { ChildrenOutletContexts, NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { Subject, Subscription, lastValueFrom } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { ModalSolicitCreditStatusComponent } from 'src/app/modules/seguimiento/components/modal-solicit-credit-status/modal-solicit-credit-status.component';
import { routeTransitionAnimations } from 'src/app/shared/animations/route-transition-animations';
import { CountryCodeSharedServices } from 'src/app/shared/services/country-code-shared.services';
import { GeneralService } from 'src/app/shared/services/general.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LoadingService } from 'src/app/shared/services/loading.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { MenuService } from '../../menu.service';
import { ProfileService } from '../../profile.service';
import { ModalInactivityComponent } from '../modal-inactivity/modal-inactivity.component';
import { ModalOnboardingComponent } from '../modal-onboarding/modal-onboarding.component';
import { AuthServiceAzureB2c } from '../../../../shared/services/auth-service-azure-b2c';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { ModalEditMeta } from 'src/app/modules/seguimiento/components/modal-edit-meta/modal-edit-meta.component';
import { GoalResponse, GoalSaveRequest } from 'src/app/shared/models/define-goal-response';
import { ModalConfirmDataMetaComponent } from 'src/app/modules/seguimiento/components/modal-confirm-data-meta/modal-confirm-data-meta.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ModalViewAchievementComponent } from 'src/app/modules/seguimiento/components/modal-view-achievement/modal-view-achievement.component';
import { ProjectionMapperService } from 'src/app/shared/services/mapper';
import { ProjectionService } from 'src/app/shared/services/api';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  providers: [ProfileService],
  animations: [routeTransitionAnimations],
  standalone: false
})
export class LayoutComponent implements OnInit, OnDestroy {

  public currentStep = 0
  public currentStepMessage = 0
  public totalStepMessage = 0
  loading: boolean = true;
  totalPercentage = 0



  hideFooter: boolean = false;
  modalWelcome!: NgbModalRef;
  modalNext!: NgbModalRef;
  closedSubscription!: Subscription;
  dismissedSubscription!: Subscription;

  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();
  private destroy$ = new Subject<void>();
  // M�todo para alternar un acorde�n espec�fico
  private renderer: Renderer2;
  private loadingTimeout: any;
  private loadingRafId: any;
  private loadingSubscription?: Subscription;
  private progressLoaderSubscription?: Subscription;
  private authServiceAzureB2c = inject(AuthServiceAzureB2c);
  modalInactivitySession!: NgbModalRef;
  modalOnboarding!: NgbModalRef;

  /*
   *  Se agrega2 modales (1. editar meta campa�al , 2. confirmaci�n de guardado al editar)
   *  Metasdir - Mi campa�a
   */
  modalEditMeta!: NgbModalRef;
  modalConfirmData!: NgbModalRef;
  /*
   *  Se agregaron las se�ales para el manejo del respon del servicio propjectionCampaing
   *  para el envio de datos a guardar del modal de edici�n de Meta
   *  de la muestra de los porcentajes de retenidas y reactivadas (desde servicio parameter)
   *  Metasdir - Mi campa�a
   */
  detailGoal = signal<GoalResponse | undefined>(undefined);
  datos = signal<any>({});
  percentageModal = signal<any>(null);
  rankPermission = signal<number>(0);

  /*
   *  Se agrega la dependencia de los servicios para el llenado de data
   *  en el modal editar meta
   *  Metasdir - Mi campa�a
   */
  private readonly projectionService = inject(ProjectionService);
  detalleService = inject(DetalleService);
  private utils = inject(CommonUtils);
  private readonly projectionMapperService = inject(ProjectionMapperService);

  constructor(
    private profileService: ProfileService,
    public authService: AuthService,
    public translate: TranslateService,
    public personalGroupService: GrupoPersonalService,
    public lastUpdateService: LastUpdateService,
    public homeService: HomeService,
    private contexts: ChildrenOutletContexts,
    public elRef: ElementRef,
    rendererFactory: RendererFactory2,
    public generalService: GeneralService,
    private _loading: LoadingService,
    private modalService: NgbModal,
    private route: Router,
    private menuService: MenuService,
    private countryCodeSharedServices: CountryCodeSharedServices,
    private parametersService: ParametersService,
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);

    if (this.authService.getCountryCode()) {
      // translate.setDefaultLang(this.authService.getCountryCode());
      // translate.use(this.authService.getCountryCode());
    }

    // Suscripci�n a countryCode con takeUntil para limpieza autom�tica
    this.countryCodeSharedServices.sharedVariable$
      .pipe(takeUntil(this.destroy$))
      .subscribe((countryCodeValue) => {
        if (countryCodeValue) {
          // translate.setDefaultLang(countryCodeValue.toLocaleLowerCase());
          // translate.use(countryCodeValue.toLocaleLowerCase());
          // console.log('todo3=>'+countryCodeValue)
        }
      });
  }
  async ngOnInit() {


    // Unsubscribe from previous subscription if it exists
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
    }

    this.handleRouteChange('init', this.route.url);

    // Suscripción a router.events con takeUntil
    this.route.events
      .pipe(takeUntil(this.destroy$))
      .subscribe(event => {
        if (event instanceof NavigationStart) {
          if (event.url !== '/inicio' && event.url !== '/' && !event.url.includes('mi-campanha-actual')) {
            this.loading = true;
          }
        }
        if (event instanceof NavigationEnd) {
          this.handleRouteChange("event", event.urlAfterRedirects);
          this.listenToLoading();
          this.listenProgressLoader();
        }
      });

    this.personalGroupService.setTimeOutSession(false);

    // Suscripci�n a isTimeOutSession$ con takeUntil
    this.personalGroupService.isTimeOutSession$
      .pipe(takeUntil(this.destroy$))
      .subscribe((isExpirationSession) => {
        if (isExpirationSession) {
          this.onTimeOutSessionInit();
        }
      });
    this.rankPermission.set(this.profileService.userData.Rank);

    this.listenToLoading();
    this.listenProgressLoader();
  }

  private async handleRouteChange(type: string, url: string) {

    if (url === '/inicio' || url === '/') {
      this.loading = false;
    }



    await Promise.all([
      this.homeService.getCurrentCampaignFromLocalStorageOrBackend(),
      this.homeService.getNextCampaignFromLocalStorageOrBackend(),
      this.profileService.getDataProfileFromLocalStorageOrBackend(),
      this.parametersService.loadDataParameters(),

      this.lastUpdateService.getLastUpdateFromBackendOrLocalStore(
        StorageKeys.INIT_HOME,
      ),
    ]);

    this.personalGroupService.setIdleTimeOutSession();
    this.personalGroupService.setTimeOutEndSession();
    this.modalService.dismissAll();
    this.loadConditionalStyles();

    // REMOVIDO: listenToLoading() y listenProgressLoader() ahora se llaman solo una vez en ngOnInit()
    // para evitar crear m�ltiples suscripciones en cada cambio de ruta

    this.hideFooter =
      (url.startsWith('/grupo-personal') &&
        !url.includes('grupo-personal/detalle')) ||
      url == '/inicio' ||
      url.includes('/mi-campanha-actual');

    if (type === 'init' && (url === '/inicio' || url === '/')) {
      this.parametersService.getOnboardingListFromLocalStorage();
      const onboardingData = this.parametersService.onboarding;

      if (onboardingData && onboardingData.length > 0) {
        let onboardingCounter = LocalStorageService.GetLocalStorage(
          StorageKeys.ONBOARDING,
        );

        let counter = 0;
        if (onboardingCounter) {
          try {
            counter = parseInt(onboardingCounter, 10) || 0;
          } catch (e) {
            counter = 0;
          }
        }
        if (counter < 3) {
          if (!this.authService.isStaff()) {
            counter++;
            LocalStorageService.SetLocalStorage(
              StorageKeys.ONBOARDING,
              counter.toString(),
            );
          }

          this.openModalOnboarding();
        }
      } else {
        /*
         *  SE AGREGA LA FUNCIONALIDAD DE ABRIR EL MODAL DE EDICI�N DE META, SI N� SE PRESENTA EL MODALDE ONBOARDING
         *  Se agrega la llamada al servicio y seteo en Localstorage
         *  en el modal editar meta
         *  Metasdir - Mi campa�a
         */
        if (Number(this.profileService.userData.Rank) >= StorageKeys.RANK_DIR_JNR) {
          this.percentageModal.set(this.parametersService.parameters.filter(x => x.group == 'PROJECTION_CAMP' && (x.key == 'RETENIDAS' || x.key == 'REACTIVADAS')));
          let jsonData = await this.detalleService.getDataFromLocalStorage(this.authService.getUserCode(), this.profileService.periodsCampaigns?.[0]);
          if (jsonData == '{}') {
            await this.detalleService.getDetailFromBackend(this.authService.getUserCode(), this.profileService.periodsCampaigns?.[0]).then(() => {
              this.getGoalDataCamp();
            });
          } else {
            this.getGoalDataCamp();
          }
        }
      }
    }
  }
  /*
   *  servicio projectionCampania
   *  Se agrega el servicio para obtener la data
   *  en el modal editar meta
   *  Metasdir - Mi campa�a
   */
  getGoalDataCamp() {
    this.projectionService.getDataProjectionCacheServ(
      this.authService.getUserCode(), this.profileService.periodsCampaigns?.[0], this.profileService.userData.TitleCode.toUpperCase(), "current"
    ).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.detailGoal.set(response);
        this.validateModalsMeta();
      },
    });
  }

  validateModalsMeta() {
    if (this.detailGoal()?.isProjectionEditable && !this.detailGoal()?.projectionUpdateDate && !!this.detailGoal()?.showModalProjectionHome) {
      // MODAL DE EDITAR META
      this.OpenModalEditMeta();
    } else if (this.projectionMapperService.validateShowModalLogroFirstLoad(this.detailGoal()!, Number(this.profileService.userData.Rank), true, this.detalleService.detail?.gv)) {
      // MODAL DE LOGRO DE META
      this.openModalAchievement(true);
    }
  }

  findScrollableElement(element: any): any {
    var hasScroll = element.scrollHeight > element.clientHeight;

    if (hasScroll) {
      return element;
    } else {
      if (element.parentNode) {
        return this.findScrollableElement(element.parentNode);
      } else {
        return element;
      }
    }
  }

  openMenu() {
    this.generalService.showToggle = true;
    let bodyElement = document.querySelector('body');
    bodyElement?.classList.add('hideScroll');
  }

  closeMenu() {
    this.generalService.showToggle = false;
    let bodyElement = document.querySelector('body');
    bodyElement?.classList.remove('hideScroll');
  }

  refreshPage() {
    this.lastUpdateService.refreshLastUpdate(StorageKeys.INIT_HOME);
    setTimeout(() => {
      window.location.reload();
    }, 500);
  }

  ngOnDestroy() {
    this.modalService.dismissAll();

    // Limpiar todas las suscripciones usando destroy$ (takeUntil se encarga autom�ticamente)
    this.destroy$.next();
    this.destroy$.complete();

    // Limpiar suscripciones individuales si a�n existen (por si acaso)
    if (this.loadingSubscription) {
      this.loadingSubscription.unsubscribe();
    }
    if (this.loadingTimeout) {
      clearTimeout(this.loadingTimeout);
    }
    if (this.loadingRafId) {
      cancelAnimationFrame(this.loadingRafId);
    }
    if (this.progressLoaderSubscription) {
      this.progressLoaderSubscription.unsubscribe();
    }
    if (this.closedSubscription) {
      this.closedSubscription.unsubscribe();
    }
    if (this.dismissedSubscription) {
      this.dismissedSubscription.unsubscribe();
    }
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      this.unsubscribe$.complete();
    }

    if (this.modalWelcome) {
      this.modalWelcome.dismiss();
    }
    if (this.modalNext) {
      this.modalNext.dismiss();
    }
    if (this.modalOnboarding) {
      this.modalOnboarding.dismiss();
    }
    if (this.modalEditMeta) {
      this.modalEditMeta.dismiss();
    }
    if (this.modalConfirmData) {
      this.modalConfirmData.dismiss();
    }
  }

  prepareRoute(outlet: RouterOutlet): boolean {
    return this.contexts.getContext('primary')?.route?.snapshot?.data?.[
      'animationState'
    ];
  }

  async listenToLoading(): Promise<void> {
    // Limpiar suscripci�n anterior si existe para evitar m�ltiples suscripciones
    if (this.loadingSubscription) {
      this.loadingSubscription.unsubscribe();
    }

    let isShowModalCredito = false;
    let isModalOpenCredit = LocalStorageService.GetLocalStorage(
      StorageKeys.GP_MODAL_CREDIT_STATUS,
    ) as any;

    // Suscripci�n con takeUntil para limpieza autom�tica
    this.loadingSubscription = this._loading.loadingSub
      .pipe(takeUntil(this.destroy$))
      .subscribe((loading) => {
        if (
          this.route.url == '/inicio' ||
          this.route.url.includes('/mi-campanha-actual') ||
          (this.route.url.includes('/inicio') && this.route.url.includes('/detalle')) ||
          (this.route.url.includes('/grupo-personal') && this.route.url.includes('/detalle'))
        ) {
          this.loading = false;
          return;
        }

        // Limpiar timeout/raf existentes
        if (this.loadingTimeout) {
          clearTimeout(this.loadingTimeout);
          this.loadingTimeout = null;
        }
        if (this.loadingRafId) {
          cancelAnimationFrame(this.loadingRafId);
          this.loadingRafId = null;
        }

        if (!loading) {
          const hideLoader = () => {
            this.loading = loading;

            if (this.route.url == '/inicio') {
              if (isShowModalCredito && !isModalOpenCredit) {
                isModalOpenCredit = true;
                LocalStorageService.SetLocalStorage(
                  StorageKeys.GP_MODAL_CREDIT_STATUS,
                  'true',
                );
                this.modalService.open(ModalSolicitCreditStatusComponent, {
                  centered: true,
                });
              } else {
                LocalStorageService.SetLocalStorage(
                  StorageKeys.GP_MODAL_CREDIT_STATUS,
                  'true',
                );
              }
            }
            this.totalPercentage = 0;
          };

          if (this.route.url == "/inicio") {
            this.loadingTimeout = setTimeout(hideLoader, 1500);
          } else {
            // Esperar a que el navegador renderice los cambios antes de ocultar el loader
            this.loadingRafId = requestAnimationFrame(() => {
              this.loadingRafId = requestAnimationFrame(hideLoader);
            });
          }

        } else {
          this.loading = loading;
        }
      });

    try {
      let isAllowUrl = false;
      const ALLOW_URLS = ['/inicio', '/mi-campanha-actual'];
      if (ALLOW_URLS.includes(this.route.url)) {
        isAllowUrl = true;
      }
      if (!isModalOpenCredit && isAllowUrl) {
        const getProfileShow = (await lastValueFrom(
          this.profileService.getProfileShowRequestCredit(),
        )) as any;
        const { visualModalCredito } = getProfileShow.data;
        isShowModalCredito = visualModalCredito;
      }
    } catch (e) { }
  }

  listenProgressLoader() {
    // Limpiar suscripci�n anterior si existe para evitar m�ltiples suscripciones
    if (this.progressLoaderSubscription) {
      this.progressLoaderSubscription.unsubscribe();
    }

    // Suscripci�n con takeUntil para limpieza autom�tica
    this.progressLoaderSubscription = this._loading.totalPercentage$
      .pipe(takeUntil(this.destroy$))
      .subscribe(percentage => {

        console.log("porcentaje en front", percentage);
        if (this._loading.totalRequests > 0) {
          this.totalPercentage = percentage;
        }
      });
  }

  handleBodyScroll() {
    if (this.generalService.showToggle) {
      let bodyElement = document.querySelector('body');
      bodyElement?.classList.add('hideScroll');
    } else {
      let bodyElement = document.querySelector('body');
      bodyElement?.classList.remove('hideScroll');
    }
  }

  toggleAccordion(action: string) {
    this.menuService.toggleAccordion(action);
  }

  loadConditionalStyles() {
    // Remove existing theme-tec.css link if it exists
    const existingLinkElement = document.querySelector(
      'link[href*="theme-tec.css"]',
    );
    if (existingLinkElement) {
      this.renderer.removeChild(document.head, existingLinkElement);
    }

    if (this.authService.isThemeTEC) {
      const linkElement = this.renderer.createElement('link');
      this.renderer.setAttribute(linkElement, 'rel', 'stylesheet');
      const timestamp = new Date().getTime();
      this.renderer.setAttribute(
        linkElement,
        'href',
        `assets/v3/styles/theme-tec.css?v=${timestamp}`,
      );
      this.renderer.appendChild(document.head, linkElement);
    }
  }

  onTimeOutSessionInit() {
    if (!this.modalInactivitySession) {
      LocalStorageService.RemoveLocalStorage(StorageKeys.TOKEN);
      localStorage.setItem('session-expired', Date.now().toString());
      this.modalInactivitySession = this.modalService.open(
        ModalInactivityComponent,
        { centered: true, backdrop: 'static', keyboard: false, size: 'sm' },
      );
      this.closedSubscription = this.modalInactivitySession.closed.subscribe(
        async (data) => {
          if (data == 'accept') {
            const msalToken = LocalStorageService.GetLocalStorage(
              StorageKeys.B2CTOKEN,
            );
            if (msalToken) {
              this.authServiceAzureB2c.logout(window.location.origin + '/#/id');
            } else {
              this.route.navigate(['/auth/logout']);
            }
          }
        },
      );
    }
  }
  openModalOnboarding() {
    const activeModal = this.modalService.hasOpenModals();
    if (!this.modalOnboarding && !activeModal) {
      this.modalOnboarding = this.modalService.open(ModalOnboardingComponent, {
        centered: true,
        windowClass: 'modal-onboarding',
      });
      this.modalOnboarding.closed.subscribe((data) => {
        this.modalOnboarding = null as any;
      });
      this.modalOnboarding.dismissed.subscribe((data) => {
        this.modalOnboarding = null as any;
      });
    }
  }
  /*
   *  Se agrega el get() para obtener el mrm
   *  Metasdir - Mi campa�a
   */
  get mrm() {
    return (
      this.parametersService.parameters.find(
        (param: any) => param.key === 'MRM_Amount',
      )?.value ?? 0
    );
  }
  /*
   *  Se agrega el get()  para validar si se cumplio la meta
   *  Metasdir - Mi campa�a
   */
  goalCompleted = computed(() => {
    if (
      Number(this.detailGoal()?.projectedSale) -
      Number(this.detalleService?.detail?.gv) ===
      null ||
      isNaN(
        Number(this.detailGoal()?.projectedSale) -
        Number(this.detalleService?.detail?.gv),
      )
    ) {
      return false;
    }
    return (
      Number(this.detailGoal()?.projectedSale) -
      Number(this.detalleService?.detail?.gv) <
      0
    );
  });

  /*
   *  Se agrega la funci�n para actualizar la data del response
   *  para guardar la nueva meta
   *  Metasdir - Mi campa�a
   */
  upadteDataGoalPostSave(result: GoalResponse) {
    this.detailGoal.set(result);
  }
  /*
   *  Se agrega la funci�n para abrir el modal de editar campa�a
   *  con al data del servicio projectionCampaing
   *  Y SE AGREGAN 2 MODALES, PARA VALIDAR EL GUARDADO despues de cerrar el modal
   *  Metasdir - Mi campa�a
   */

  viewModalForDay(idGoal: any) {
    this.projectionService.modalView(idGoal, this.detalleService.detail.code, this.homeService?.currentcampaign?.campaign!, this.homeService?.currentcampaign?.year!, this.profileService.periodsCampaigns?.[0]).subscribe();
  }

  OpenModalEditMeta() {
    if (this.authService.isStaff()) return;
    this.viewModalForDay(this.detailGoal()?.id);
    // this.dataLayerService.logEvent('event_click_ventana_editar_sueno', 'Ventana_editar_sueno', '/mi-campanha-actual');
    this.datos.set({
      ...{ assistant: this.authService?.isAssistant },
      ...{ staff: this.authService?.isStaff() },
      ...{ mrm: this.mrm },
      ...{ week: this.homeService?.week },
      ...{ rank: this.detalleService?.detail?.mainStart },
      ...{ gp: this.detalleService?.detail?.gv },
      ...{ symbol: this.detalleService?.detail?.currencySymbol },
      ...{ currency: this.detalleService?.detail?.currencyCode },
      ...{ GoalCompleted: this.goalCompleted() },
      ...{
        campanings: this.utils.FormatCampName(
          this.profileService?.userData?.Periods,
        ),
      },
      ...{ percentage: this.percentageModal() },
      ...this.detailGoal(),
    });

    this.modalEditMeta = this.modalService.open(ModalEditMeta, {
      ...this.projectionMapperService.getOptionsModalMeta(),
      beforeDismiss: () => {
        const auxData = this.modalEditMeta.componentInstance.getDataNotSave as {
          dataRequest: GoalSaveRequest;
          dataResponse: GoalResponse;
        } | null;
        if (auxData && typeof auxData === 'object')
          this.openModalConfirmData(auxData.dataRequest, auxData.dataResponse);
        return true;
      },
    });
    this.modalEditMeta.componentInstance.dataRecibida = this.datos;
    this.modalEditMeta.componentInstance.inSales = this.detalleService?.detail?.gv;
    this.modalEditMeta.componentInstance.dataCampaingKey = this.profileService.periodsCampaigns?.[0];
    this.modalEditMeta.result
      .then((result: { action: string; response: GoalResponse | null }) => {
        if (result.action == 'save') this.upadteDataGoalPostSave(result.response!);
      })
      .catch(() => this.utils.notError);
  }

  openModalConfirmData(dataRequest: GoalSaveRequest, dataResponse: GoalResponse) {
    this.modalConfirmData = this.modalService.open(ModalConfirmDataMetaComponent, { ...this.projectionMapperService.getOptionsModalConfirm() });
    this.modalConfirmData.componentInstance.dataGoalRequest = dataRequest;
    this.modalConfirmData.componentInstance.dataGoalResponse = dataResponse;
    this.modalConfirmData.componentInstance.dataCampaingKey = this.profileService.periodsCampaigns?.[0];
    this.modalConfirmData.result
      .then((result: GoalResponse) => this.upadteDataGoalPostSave(result))
      .catch(() => this.utils.notError);
  }

  openModalAchievement(isRegisterFirstView: boolean) {
    const modalRef = this.modalService.open(ModalViewAchievementComponent, { ...this.projectionMapperService.getOptionsModalLogro() });
    modalRef.componentInstance.isRegisterFirstView = isRegisterFirstView;
    modalRef.componentInstance.inNameFileGoal = this.detailGoal()?.goalReachedFileName;
    modalRef.componentInstance.inIdProjection = this.detailGoal()?.id;
    modalRef.componentInstance.inUuidProjection = this.detailGoal()?.goalReachedUUID;
    modalRef.componentInstance.dataCampaingKey = this.profileService.periodsCampaigns?.[0];
  }
}