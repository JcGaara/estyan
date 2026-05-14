import { AfterViewInit, Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { take } from 'rxjs/operators';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { LoginErrorTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { AuthService, UserResponseDtoApi } from '../../../auth.service';
import { TranslateService } from '@ngx-translate/core';
import { AppConfig } from 'src/app/app.config';
import { AuthServiceAzureB2c } from 'src/app/shared/services/auth-service-azure-b2c';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';

@Component({
    selector: 'app-login-azure-b2c-id',
    templateUrl: './login-azure-b2c-id.component.html',
    styleUrls: ['./login-azure-b2c-id.component.scss'],
    standalone: false
})
export class LoginAzureB2cIdComponent implements OnInit, AfterViewInit, OnDestroy {

  public countryCode: string = "";
  loginDisplay = false;
  authError = false;
  userType = "";

  userCode = ""
  callLogin = false;
  loading: boolean = true;
  totalPercentage = 0;
  private readonly _destroying$ = new Subject<void>();
  country: string | null | undefined;

  private navigatingInternally = false;
  constructor(
    private route: ActivatedRoute,
    public authService: AuthService,
    private _router: Router,
    private profileService: ProfileService,
    private parametersService: ParametersService,
    private applicationInsightsService: ApplicationInsightsService,
    private lastUpdateService: LastUpdateService,
    public translate: TranslateService,
    public appConfig: AppConfig,
    private authServiceAzureB2c: AuthServiceAzureB2c,
    private deniedNavigationUserService: DeniedNavigationUserService,
  ) {

    this._router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.navigatingInternally = true;
      }
    });

    const result = parseInt(this.profileService.getCountCancel || "0");
    if (result > 2) {
      sessionStorage.removeItem("count");
    }
    this.profileService.setCountCancel();
  }

  @HostListener('window:beforeunload', ['$event'])
  unloadHandler(event: any) {
    if (!this.navigatingInternally) {
      sessionStorage.removeItem("count");
    }
  }
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.country = params.get('country'); // Si el parámetro de país está presente, se obtiene; si no, será `null`
      // this.translate.setDefaultLang(this.country?.toLocaleLowerCase() ?? 'mx');
      // this.translate.use(this.country?.toLocaleLowerCase() ?? 'mx');
    });
  }

  ngAfterViewInit(): void {

    this.route.data.subscribe((data: any) => {
      if (data.countryCode) {
        this.countryCode = data.countryCode;
      }
    });

    this.authServiceAzureB2c.b2cCode$.pipe(take(1)).subscribe((token) => {
      this.authService.loginb2c(token, this.country).subscribe({
        next: async (response) => { this.handleLoginSuccess(response); },
        error: (error) => { this.handleLoginError(error); }
      });
    });

  }

  async handleLoginSuccess(response: any) {
    this.authError = false;
    const { body, status } = response;

    if (status === 200) {
      const ip: string = this.authService.getIp();
      const sessionId = this.applicationInsightsService.getSessionId();
      const transactionId = this.authService.generateTransactionId(body.transactionId, sessionId);
      console.log("SessionId: " + sessionId)
      this.applicationInsightsService.logEvent({ name: 'IniciaSession_' + body.data.countryCode + "_" + body.data.directorCode + "_" + transactionId });

      if (body.code === '004') {
        this.totalPercentage = 0
        this.storeUserDataAndTerms(body.data, ip);
      } else {
        this.totalPercentage = 8
        if (this.userType === 'staff') {
          this.storeUserDataAndRedirectToSwitchAccount(body.data, ip);
        } else {
          if (body.data.showOrderCampaignModal) {
            this.storeUserDataAndRedirectToOrdersModal(body.data, ip);
          } else {
            this.storeUserDataAndRedirectToHome(body.data, ip);
          }
        }
      }
    }
  }
  handleLoginRequestTokenError(error: any) {

    this.authError = true;

    switch (error.status) {
      case 400:
        //Ingresa en 400 Bad Request despues de cambio de contraseña mediante ¿Olvidaste tu contraseña? del formulario de Login B2c
        console.error("Redireccionar a login Id");
        localStorage.removeItem(StorageKeys.B2CTOKEN_CODE);
        localStorage.removeItem(StorageKeys.B2CTOKEN);
        this.authServiceAzureB2c.logout(window.location.origin + "#/id");
        break;
      case 401:
        this.handleUnauthorizedError(error);
        break;
      default:
        this.authService.authErrorMessage = ""
        localStorage.removeItem(StorageKeys.B2CTOKEN_CODE);
        localStorage.removeItem(StorageKeys.B2CTOKEN);
        this.authServiceAzureB2c.logout(window.location.origin + "#/id/auth-error/000?isAzureB2c=1");
        break;
    }
  }
  handleLoginError(error: any) {

    this.authError = true;

    switch (error.status) {
      case 400:
        this.authServiceAzureB2c.logout(window.location.origin + "#/id");
        break;
      case 401:
        this.handleUnauthorizedError(error);
        break;
      default:
        this.authService.authErrorMessage = ""
        this._router.navigate([`/id/auth-error/${LoginErrorTypes.CODE_TOKEN_APP_FAILED}`], { queryParams: { isAzureB2c: 1 } });
        break;
    }
  }

  handleUnauthorizedError(error: any) {

    let currentErrorCode ="";
    if(!error.error) {
      const userCode: string = this.authService.getUserCode();
      const sessionId = this.applicationInsightsService.getSessionId();
      this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_LoginAzureB2cIdComponent_handleUnauthorizedError_${userCode}_${sessionId}` });

      this._router.navigate(['/auth/logout']);
      return;
    }
    let countryCodeError = error.error.CountryCode.toLowerCase();
    let info = "";
    const arrErrors = error.error.Errors;
    arrErrors.forEach((err: any) => {
      switch (err.code) {
        case LoginErrorTypes.CODE_OK:
          currentErrorCode = LoginErrorTypes.CODE_OK
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_WHITELIST:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_WHITELIST
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_BLOQUED:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_BLOQUED
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_UNACTIVE:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_UNACTIVE
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_ISNOTDIRECTOR:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_ISNOTDIRECTOR
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_DIRECTORNOTACCEPT_TC:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_DIRECTORNOTACCEPT_TC
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_CHANGE_PASSWORD:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_CHANGE_PASSWORD
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_PENALIZED:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_PENALIZED
          break;
        case LoginErrorTypes.CODE_LOGIN_DISABLED:
          //countryCodeError=countryCodeError=="pe"? "pe_tec": countryCodeError 
          currentErrorCode=LoginErrorTypes.CODE_LOGIN_DISABLED;
          info = btoa(err.info ?? "");
          break;
        case LoginErrorTypes.CODE_RESTRICTED_BY_SANCTION:
          currentErrorCode = LoginErrorTypes.CODE_RESTRICTED_BY_SANCTION
          break;

        case LoginErrorTypes.CODE_URL_MAINTENANCE:
          currentErrorCode = LoginErrorTypes.CODE_URL_MAINTENANCE
          break;
        case LoginErrorTypes.CODE_ERROR:
          currentErrorCode = LoginErrorTypes.CODE_ERROR
          break;
        default:
          currentErrorCode = LoginErrorTypes.CODE_TOKEN_APP_FAILED
          break;
      }

      if (currentErrorCode == LoginErrorTypes.CODE_LOGIN_DISABLED || currentErrorCode == LoginErrorTypes.CODE_URL_MAINTENANCE) {
        this._router.navigate([`/errorPage/${currentErrorCode}/${countryCodeError}`], { queryParams: { isAzureB2c: 1, info: info } });
      } else {
        this._router.navigate(["/id/auth-error/" + currentErrorCode], { queryParams: { isAzureB2c: 1 } });
      }

    });
  }

  storeUserDataAndRedirectToOrdersModal(body: UserResponseDtoApi, ip: string) {
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_NORMAL, body.token, body.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.getProfileAndRedirect(StorageKeys.REDIRECT_ORDERS_MODAL);
  }

  storeUserDataAndRedirectToSwitchAccount(body: UserResponseDtoApi, ip: string) {
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_STAFF, body.token, body.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.authService.stateModalSwitchAccount = true;
    this._router.navigate(["/switch-account"]);
  }

  storeUserDataAndTerms(body: UserResponseDtoApi, ip: string) {
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_NORMAL, body.token, body.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.authService.termsText = body.termsConditions;
    this.authService.idTermCondition = body.idTermsConditions;

    // Obtener el perfil del usuario
    this.getProfileAndRedirect(StorageKeys.REDIRECT_TERMS_AND_COND);
  }

  storeUserDataAndRedirectToHome(body: UserResponseDtoApi, ip: string) {
    if (body.isAssistant == true) {
      this.countryCode = body.countryCode.toLowerCase();
      this.userCode = body.directorCode;
    }
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_OK, StorageKeys.USER_TYPE_NORMAL, body.token, body.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType, body.assistantUserCode, body.assistantCountry);
    this.authService.stateModalTyC = false;

    // Obtener el perfil del usuario y redirigir
    this.getProfileAndRedirect(StorageKeys.REDIRECT_NORMAL);
  }

  async getProfileAndRedirect(redirect: any) {
    await this.profileService.getProfileBackend().subscribe({
      next: async (response) => {
        let { data }: any = response.body;
        this.authService.setUserCode(data.code);

        this.profileService.setDataProfileLocalStorage(data);

        await this.parametersService.loadDataParameters();

        if (!this.authService.isAndinoCountry()) {
          await this.lastUpdateService.getLastUpdateInit(StorageKeys.INIT_HOME)
        }

        this.deniedNavigationUserService.loadRoleNavigationConfig();
        // Redireccionar según el tipo de redirect
        switch (redirect) {
          case StorageKeys.REDIRECT_NORMAL:
            this.authService.stateModalTyC = false;
            this.authService.stateOrderDecisionMOdal = false;
            this.authService.redirectUrl = LocalStorageService.GetLocalStorage(StorageKeys.REDIRECT_URL);
            LocalStorageService.RemoveLocalStorage(StorageKeys.REDIRECT_URL);
            const redirectUrl = this.authService.redirectUrl ? this.authService.redirectUrl : '/inicio';

            if (this.hasFragment(redirectUrl)) {
              const [urlWithoutFragment, fragment] = redirectUrl.split('#');
              this._router.navigate([urlWithoutFragment], {
                fragment: fragment
              });

            } else {
              this._router.navigate([redirectUrl]);
            }

            break;
          case StorageKeys.REDIRECT_STAFF:
            this.authService.stateModalSwitchAccount = true;
            this._router.navigate(['/switch-account']);
            break;
          case StorageKeys.REDIRECT_TERMS_AND_COND:
            this.totalPercentage = 100;
            setTimeout(() => {
              this.authService.stateModalTyC = true;
              this.totalPercentage = 0;
            }, 1000);
            break;
          case StorageKeys.REDIRECT_ORDERS_MODAL:
            this.authService.stateOrderDecisionMOdal = true;
            break;
          default:

            break;
        }
      },
      error: (error) => {
        console.error(error);
        this._router.navigate([`./id/auth-error/${LoginErrorTypes.CODE_ERROR}`]);
      }
    });
  }

  ngOnDonTyc($event: any) {
    this.profileService.setIsNotAccept($event);
  }
  hasFragment(url: any): boolean {
    return url.includes('#');
  }

  setAddPercentageBrowser() {
    const result = parseInt(this.profileService.getCountCancel || "0");
    if (result == 2) {
      sessionStorage.removeItem("count");
      this.totalPercentage = 100;
    }
    else if (result == 1 && this.profileService.getIsNotAccept() == "-1") {
      sessionStorage.removeItem("isnot");
      this.totalPercentage = 100;
    }
    return result;
  }

  ngOnDestroy(): void {
    this._destroying$.next(undefined);
    this._destroying$.complete();
  }


}
