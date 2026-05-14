import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, NgZone, OnDestroy, OnInit, Output } from '@angular/core';
import { ProfileService } from '../../profile.service';

import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { BackService } from 'src/app/shared/services/back.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { GeneralService } from 'src/app/shared/services/general.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';

import { ModalLogoutComponent } from '../modal-logout/modal-logout.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Subject, Subscription, fromEvent } from 'rxjs';
import { takeUntil, throttleTime } from 'rxjs/operators';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';




@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    standalone: false
})
export class HeaderComponent implements AfterViewInit, OnInit, OnDestroy {

  currentStep = 3;
  showStaff = false;
  urlEditProfile = "";
  urlPlaceOrder = "";
  isStickyActive = false;
  applicationCodes: any = ApplicationCodes
  announcement = "SOLO POR HOY: LÍNEA TOTAL BLOCK 2X1"
  announcementActive = true;
  isDesktop = false;
  modalLogout!: NgbModalRef;
  closedSubscription!: Subscription;
  dismissedSubscription!: Subscription;

  private destroy$ = new Subject<void>();
  private resizeSubscription?: Subscription;
  private fragmentSubscription?: Subscription;

  isAssistant: Boolean = false;


  @Output() refreshData: EventEmitter<any> = new EventEmitter();

  constructor(
    private homeService: HomeService,
    public profileService: ProfileService,
    public authService: AuthService,
    private router: Router,
    public translate: TranslateService,
    private _dataLayerService: DataLayerService,
    private personalGroupService: GrupoPersonalService,
    public backService: BackService,
    public appConfig: AppConfig,
    public generalService: GeneralService,
    private route: ActivatedRoute,
    public parametersService: ParametersService,
    private modalService: NgbModal,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    public applicationInsightsService: ApplicationInsightsService,
  ) {

    console.log(this.translate.getDefaultLang())

    // Suscripción a router.events con takeUntil para limpieza automática
    this.router.events
      .pipe(takeUntil(this.destroy$))
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          if (!event.url.includes('/grupo-personal')) {
            this.personalGroupService.searchTerm = '';
          }
        }
      });
  }

  get colorRole() {
    return this.profileService.userData.Color?.toLowerCase() ?? "black";
  }
  get codeCns() {
    return this.authService.getUserCode();
  }
  get userName() {
    if (this.profileService.userData.Name != '' && this.profileService.userData.Name != null) {
      return this.profileService.userData.Name + ' ' + this.profileService.userData.FamilyName;
    } else {
      return this.profileService.userData.GivenName + ' ' + this.profileService.userData.FamilyName;
    }
  }

  get isEditProfile() {
    return this.profileService.userData.MenuHeader.showEditProfile;
  }

  get isPlaceOrder() {
    return this.profileService.userData.MenuHeader.showPlaceOrder;

  }


  getAnnouncement() {
    this.announcementActive = true
    this.announcement = "SOLO POR HOY: LÍNEA TOTAL BLOCK 2X1"
  }


  isAndinoCountries(): boolean {
    return this.authService.isAndinoCountry();
  }

  refreshDisabled = false;
  private refreshTimeout: any;

  refreshPage() {
    if (this.refreshDisabled) return;

    this.refreshData.emit();
    this.refreshDisabled = true;

    LocalStorageService.SetLocalStorage(StorageKeys.REFRESH_COOLDOWN, Date.now().toString());

    const minutes = this.timeFrecuencyRefresh || 3;
    this.refreshTimeout = setTimeout(() => {
      this.refreshDisabled = false;
      LocalStorageService.RemoveLocalStorage(StorageKeys.REFRESH_COOLDOWN);
    }, minutes * 60 * 1000);
  }

  private checkRefreshCooldown() {
    const lastRefresh = LocalStorageService.GetLocalStorage(StorageKeys.REFRESH_COOLDOWN);
    if (lastRefresh) {
      const minutes = this.timeFrecuencyRefresh || 3;
      const cooldownTime = minutes * 60 * 1000;
      const timePassed = Date.now() - Number(lastRefresh);

      if (timePassed < cooldownTime) {
        this.refreshDisabled = true;
        this.refreshTimeout = setTimeout(() => {
          this.refreshDisabled = false;
          LocalStorageService.RemoveLocalStorage(StorageKeys.REFRESH_COOLDOWN);
        }, cooldownTime - timePassed);
      } else {
        this.refreshDisabled = false;
        LocalStorageService.RemoveLocalStorage(StorageKeys.REFRESH_COOLDOWN);
      }
    }
  }

  ngOnInit() {

    this.checkRefreshCooldown();
    this.checkScreenSize();

    let userType: any = LocalStorageService.GetLocalStorage(StorageKeys.USER_TYPE);
    if (userType == StorageKeys.USER_TYPE_STAFF.toString()) {
      this.showStaff = true;
    } else {
      this.showStaff = false;
    }

    this.getAnnouncement()

    /*
    this.getProfileData();


    this.profileService.profileAnnounced$.subscribe(() => {
      this.getProfileData();
    })*/

    let obj = this.appConfig.getConfig().countriesLogin.find((z: { value: any; }) => z.value == this.authService.getCountryCode().toLowerCase());
    this.urlEditProfile = obj?.urlEditProfile || '';
    this.urlPlaceOrder = obj?.urlPlaceOrder || '';
    this.isAssistant = this.authService.isAssistant;


    this.loadShoppingCartSize();
  }

  onToggle() {
    this.generalService.showToggle = !this.generalService.showToggle;
    // Forzar detección de cambios inmediata para respuesta instantánea
    this.cdr.detectChanges();
  }

  ngAfterViewInit() {
    // Suscripción a route.fragment con takeUntil para limpieza automática
    this.fragmentSubscription = this.route.fragment
      .pipe(takeUntil(this.destroy$))
      .subscribe(async (fragment: any) => {
        if (fragment == "menu") {
          this.onToggle();
        }
      });

    // Configurar resize listener con throttling usando RxJS
    this.ngZone.runOutsideAngular(() => {
      this.resizeSubscription = fromEvent(window, 'resize', { passive: true })
        .pipe(
          throttleTime(150), // Throttle a 150ms para mejor rendimiento
          takeUntil(this.destroy$)
        )
        .subscribe(() => {
          this.ngZone.run(() => {
            this.checkScreenSize();
          });
        });
    });
  }

  switchAccount() {

    this.homeService.step = 0
    this.closeMenu()
    let dirCode: any = this.authService.getUserCodeStaff();
    let countryCode: any = this.authService.getCountryCodeStaff();
    this._dataLayerService.logEvent("event_click_menu", "Cambiar Directora", "/switch-account");
    const timeExpire = LocalStorageService.GetLocalStorage(StorageKeys.TIME_EXPIRE_STAFF);
    const ip: string = this.authService.getIp();
    const userName: string = this.authService.getUserNameStaff();
    const token: string = this.authService.getTokenStaff();
    const isCorporative: Boolean = this.authService.isCorporative;
    const isAssistant: Boolean = this.authService.isAssistant;
    const loginType = this.authService.getLoginType();

    this.authService.storeUserData(userName, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_STAFF, token, countryCode, dirCode, timeExpire, ip, isCorporative, isAssistant, loginType);
    this.authService.stateModalSwitchAccount = true;
    this.router.navigate(["/switch-account"]);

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

  closeMenu() {
    this.generalService.showToggle = false;
    this.handleBodyScroll()
  }

  openMenu() {
    this.generalService.showToggle = true;
    this.handleBodyScroll()
  }


  async logOut($event: any) {

    $event.preventDefault();
    this.closeMenu()

    const userCode: string = this.authService.getUserCode();
    const sessionId = this.applicationInsightsService.getSessionId();
    this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_${userCode}_${sessionId}` });

    if (!this.isAndinoCountries()) {
      this.personalGroupService.step = 0;
      this.modalLogout = this.modalService.open(ModalLogoutComponent, { centered: true });

      // Limpiar suscripción anterior si existe
      if (this.closedSubscription) {
        this.closedSubscription.unsubscribe();
      }

      // Suscripción a modal.closed con takeUntil para limpieza automática
      this.closedSubscription = this.modalLogout.closed
        .pipe(takeUntil(this.destroy$))
        .subscribe((data) => {
          console.log(data);
          if (data == "accept") {
            this.router.navigate(['/auth/logout']);
          }
        });
    } else {
      this._dataLayerService.logEvent("event_click_menu", "Cerrar sesión", "/logout");
      this.router.navigate(['/auth/logout']);
    }

  }





  ngOnDestroy() {
    // Limpiar todas las suscripciones usando destroy$ (takeUntil se encarga automáticamente)
    this.destroy$.next();
    this.destroy$.complete();

    // Limpiar suscripciones individuales si aún existen (por si acaso)
    if (this.closedSubscription) {
      this.closedSubscription.unsubscribe();
    }
    if (this.dismissedSubscription) {
      this.dismissedSubscription.unsubscribe();
    }
    if (this.resizeSubscription) {
      this.resizeSubscription.unsubscribe();
    }
    if (this.refreshTimeout) {
      clearTimeout(this.refreshTimeout);
    }
    if (this.fragmentSubscription) {
      this.fragmentSubscription.unsubscribe();
    }
  }

  onBack() {
    this.backService.back();
  }



  async openPlaceOrder($event: Event) {
    let path = this.router.url
    this._dataLayerService.logEvent("event_click_menu", "Realizar Pedido", path);
  }


  get isStaff() {

    if (this.authService.isStaff()) {
      return true
    }
    return false
  }



  get getUrlPlaceOrderLatam() {
    return this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES
      && x.key == ApplicationCodes.Pedidos)?.valueString
  }

  get isRefreshEnabled() {
    return this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.CONF_FREC_ACTUALIZACION
      && x.key == StorageKeys.CONF_MBTUPD)?.valueBoolean && !this.authService.isAndinoCountry()
  }

  get timeFrecuencyRefresh() {
    return this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.CONF_FREC_ACTUALIZACION
      && x.key == StorageKeys.CONF_TMBTUPD)?.value
  }

  sizeShoppingCart: string = '0';
  isLoadingCart: boolean = false;

  async loadShoppingCartSize() {
    if (this.authService.isAndinoCountry()) {
      this.sizeShoppingCart = "";
      return;
    }
    this.isLoadingCart = true;
    try {
      const response = await this.profileService.getDataShoppingCartBackend() as any;
      this.sizeShoppingCart = response || 0;
    } catch (error) {
      console.error('Error loading shopping cart size:', error);
      this.sizeShoppingCart = '0';
    } finally {
      this.isLoadingCart = false;
    }
  }

  // REMOVIDO: @HostListener de resize - ahora se maneja con RxJS y throttling en ngAfterViewInit
  // para mejor rendimiento

  checkScreenSize(): void {
    this.isDesktop = window.innerWidth >= 1024; // Calcula el estado
  }


  getUrlPlaceOrderTEC() {
    return this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES
      && x.key == ApplicationCodes.ContadorPedidos)?.valueString
  }

}
