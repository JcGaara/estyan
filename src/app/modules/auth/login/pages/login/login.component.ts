import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { AppConfig } from 'src/app/app.config';
import { Options } from 'src/app/modules/custom-forms/options';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';
import { AuthServiceAzureAd } from 'src/app/shared/services/auth-service-azure-ad';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { LoginErrorTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ModalConfirmCountryComponent } from '../../../components/modal-confirm-country/modal-confirm-country';
import { AuthService, UserResponseDtoApi } from '../../../auth.service';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: false
})
export class LoginComponent implements OnInit, AfterViewInit {
  status: boolean = false;
  public userType: string = "";
  public countryCode: string = "";
  public userCode: string = "";
  public password: string = "";
  public authError = false;
  public idTermCondition = 0;
  public authErrorMessage = "";
  public submitted = false;
  public hidePwd: boolean = true
  public forgotPasswordUrl?: string = "";
  public changePasswordUrl?: string = "";
  public signupUrl = "";

  public captchaResponse = "";
  public loginDisable: boolean = false;
  public options: Options[] = [];
  @ViewChild('myInputUserName') myInputUserName: ElementRef | undefined;
  private mutationObserver!: MutationObserver;

  public is_login_staff_new = false;
  private dataLoginAzureAD: UserResponseDtoApi = {} as UserResponseDtoApi;

  public isShowlinkMX = false;
  constructor(
    public authService: AuthService,
    private _router: Router,
    private _dataLayerService: DataLayerService,
    public translate: TranslateService,
    public appConfig: AppConfig,
    private route: ActivatedRoute,
    private profileService: ProfileService,
    private renderer: Renderer2,
    private parametersService: ParametersService,
    private authServiceAzureAD: AuthServiceAzureAd,
    private modalService: NgbModal,
    private applicationInsightsService: ApplicationInsightsService,
    private lastUpdateService: LastUpdateService,
    private deniedNavigationUserService: DeniedNavigationUserService
  ) {

    this.is_login_staff_new = this.appConfig.getConfig().is_login_staff_new && window.location.href.indexOf('login-staff') >= 0;
    if (this.is_login_staff_new) {

      if (!localStorage.getItem(StorageKeys.ADTOKEN)) {
        this.authServiceAzureAD.login();
      } else {
        this.authService.loginAzureAD(localStorage.getItem(StorageKeys.ADTOKEN)).subscribe({
          next: async (response: any) => {
            const { body } = response;
            this.dataLoginAzureAD = body.data;
            const { assignedCountries } = body.data;
            const ip: string = this.authService.getIp();
            this.submitted = false;
            this.dataLoginAzureAD.isCorporative = true;
            LocalStorageService.SetLocalStorage(StorageKeys.USER_ADDRESS_STAFF, JSON.stringify(assignedCountries))
            this.storeUserDataAndRedirectToSwitchAccountAzure(this.dataLoginAzureAD, ip);
          },
          error: (response) => {
            localStorage.removeItem(StorageKeys.ADTOKEN)
            this.handleLoginErrorMSAL(response);
          },
        });
      }

    }

  }

  ngOnInit() {

    this.authService.setInLoginView(true);

    let introState = LocalStorageService.GetLocalStorage(StorageKeys.GP_MODAL_INTRODUCCION)

    if (introState) {
      this.authService.stateIntro = false;
    } else {
      this.authService.stateIntro = true;
    }

    this.route.data.subscribe((data: any) => {
      this.userType = data.userType;
      if (this.userType === 'staff') {
        this.options = this.appConfig.getConfig().countriesLoginStaff;
      } else {
        this.options = this.appConfig.getConfig().countriesLogin;
      }

      if (data.countryCode) {
        this.countryCode = data.countryCode;
      }
    });

    this.signupUrl = this.appConfig.getConfig().signupUrl;
    this.authService.getAndSaveIpFromUrlExternal();
    this._router.events.subscribe((event: any) => {
      //if (event.routerEvent instanceof NavigationEnd && event.routerEvent.url === '/login') {
      //this.loadHubSpotScript();
      //}
    });

  }

  ngAfterViewInit() {
    this.focusMyInput();
  }

  focusMyInput() {
    if (this.myInputUserName !== undefined) {
      this.renderer.selectRootElement(this.myInputUserName.nativeElement).focus();
    }
  }

  sendDataLogin(captchaResponse: any) {

    this.userCode = this.userCode.trim();

    this.submitted = true;
    this.loginDisable = true;

    const values = {
      countryCode: this.countryCode,
      userCode: this.userCode,
      password: this.password,
      rc: captchaResponse,
      userType: this.userType,
    };


    const eventType = this.userType === 'staff' ? 'Iniciar Sesión (Staff)' : 'Iniciar Sesión';
    this._dataLayerService.logEventLogin('event_view', eventType,
      this.userType === 'staff' ? '/login-staff' : '/login');

    this.authService.login(values).subscribe({
      next: async (response) => {
        this.handleLoginSuccess(response);
      },
      error: (error) => {
        this.handleLoginError(error);
      },
    });
  }



  handleLoginSuccess(response: any) {
    this.authError = false;
    const { body, status } = response;

    if (status === 200) {
      const ip: string = this.authService.getIp();
      const sessionId = this.applicationInsightsService.getSessionId();
      const transactionId = this.authService.generateTransactionId(body.transactionId, sessionId);
      this.applicationInsightsService.logEvent({ name: 'IniciaSession_success_' + this.countryCode + "_" + this.userCode + "_" + transactionId });

      if (body.code === '004') {
        this.storeUserDataAndTerms(body.data, ip);
      } else {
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
  storeUserDataAndRedirectToOrdersModal(body: UserResponseDtoApi, ip: string) {
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_NORMAL, body.token, this.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.getProfileAndRedirect(StorageKeys.REDIRECT_ORDERS_MODAL);
  }

  storeUserDataAndTerms(body: UserResponseDtoApi, ip: string) {
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_NORMAL, body.token, this.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.authService.termsText = body.termsConditions;
    this.authService.idTermCondition = body.idTermsConditions;

    // Obtener el perfil del usuario
    this.getProfileAndRedirect(StorageKeys.REDIRECT_TERMS_AND_COND);
  }

  storeUserDataAndRedirectToHome(body: UserResponseDtoApi, ip: string) {
    let countryCode = body.isAssistant ? body.countryCode.toLowerCase() : this.countryCode;
    let userCode = body.isAssistant ? body.directorCode : this.userCode;

    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_OK, StorageKeys.USER_TYPE_NORMAL, body.token, countryCode, userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType, body.assistantUserCode, body.assistantCountry);
    this.authService.stateModalTyC = false;

    // Obtener el perfil del usuario y redirigir
    this.getProfileAndRedirect(StorageKeys.REDIRECT_NORMAL);
  }

  storeUserDataAndRedirectToSwitchAccount(body: UserResponseDtoApi, ip: string) {
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_STAFF, body.token, this.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.authService.stateModalSwitchAccount = true;
    this._router.navigate(["/switch-account"]);
  }
  storeUserDataAndRedirectToSwitchAccountAzure(body: UserResponseDtoApi, ip: string) {
    body.isCorporative = true;
    this.authService.storeUserData(body.name, StorageKeys.SESSION_STATUS_PENDING, StorageKeys.USER_TYPE_STAFF,
      body.token, this.countryCode, this.userCode, body.timeExpire, ip, body.isCorporative, body.isAssistant, body.loginType);
    this.authService.stateModalSwitchAccount = true;
    this._router.navigate(["/switch-account"]);
  }
  async getProfileAndRedirect(redirect: any) {
    await this.profileService.getProfileBackend().subscribe({
      next: async (response) => {
        let { data }: any = response.body;
        this.profileService.setDataProfileLocalStorage(data);
        this.deniedNavigationUserService.loadRoleNavigationConfig();
        await this.parametersService.loadDataParameters();

        if (!this.authService.isAndinoCountry()) {
          await this.lastUpdateService.getLastUpdateInit(StorageKeys.INIT_HOME)
        }

        this.enabledButonLogin();
        // Redireccionar según el tipo de redirect
        switch (redirect) {
          case StorageKeys.REDIRECT_NORMAL:
            this.authService.stateModalTyC = false;
            this.authService.stateOrderDecisionMOdal = false;

            const redirectUrl = this.authService.redirectUrl ? this.authService.redirectUrl : '/inicio';

            //Recordar que cuando se ejecuta la siguiente linea se refresca la pagina y se borra el estado de los services
            window.location.href = "/#" + redirectUrl;
            break;
          case StorageKeys.REDIRECT_STAFF:
            this.authService.stateModalSwitchAccount = true;
            this._router.navigate(['/switch-account']);
            break;
          case StorageKeys.REDIRECT_TERMS_AND_COND:
            this.authService.stateModalTyC = true;
            break;
          case StorageKeys.REDIRECT_ORDERS_MODAL:
            this.authService.stateOrderDecisionMOdal = true;
            break;
          default:
            this.authErrorMessage = 'No hay redirect configurado.';
            break;
        }
      },
      error: (error) => {
        console.error(error);
        // this.handleProfileError();
        this.enabledButonLogin();
      }
    });
  }

  handleProfileError() {
    console.error('Ocurrió un error al obtener el perfil.');

    this.authError = true;
    this.submitted = false;
    this.loginDisable = false;
    this.authErrorMessage = 'Ocurrió un error al obtener el perfil.';
  }

  handleLoginError(error: any) {

    this.authError = true;
    this.submitted = false;
    this.loginDisable = false;
    switch (error.status) {
      case 401:
        this.handleUnauthorizedError(error);
        break;
      case 403:
        this.handleUnauthorizedError(error);
        break;
      default:
        this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_ERROR;
        break;
    }
  }

  handleUnauthorizedError(error: any) {
    this.authErrorMessage = 'login.errors.000';
    const arrErrors = error.error.Errors;
    const countryCodeResponse = error.error.CountryCode.toLowerCase();
    let info = "";
    arrErrors.forEach((err: any) => {
      switch (err.code) {
        case LoginErrorTypes.CODE_OK:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_OK;
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_WHITELIST:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_UNAUTHORIZED_WHITELIST;
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_BLOQUED:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_UNAUTHORIZED_BLOQUED;
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_UNACTIVE:
        case LoginErrorTypes.CODE_UNAUTHORIZED_ISNOTDIRECTOR:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_UNAUTHORIZED_UNACTIVE;
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_DIRECTORNOTACCEPT_TC:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_UNAUTHORIZED_DIRECTORNOTACCEPT_TC;
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_CHANGE_PASSWORD:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_UNAUTHORIZED_CHANGE_PASSWORD;
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_PENALIZED:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_UNAUTHORIZED_PENALIZED;
          break;
        case LoginErrorTypes.CODE_LOGIN_DISABLED:
          //this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_LOGIN_DISABLED;
          info = btoa(err.info ?? "");
          window.location.href = `${window.location.origin}#/errorPage/${LoginErrorTypes.CODE_LOGIN_DISABLED}/${countryCodeResponse}?info=${info}`;
          break;
        case LoginErrorTypes.CODE_RESTRICTED_BY_SANCTION:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_RESTRICTED_BY_SANCTION
          break;
        case LoginErrorTypes.CODE_URL_MAINTENANCE:
          //this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_URL_MAINTENANCE
          window.location.href = `${window.location.origin}#/errorPage/${LoginErrorTypes.CODE_URL_MAINTENANCE}/${countryCodeResponse}`
          break;
        case LoginErrorTypes.CODE_COUNTRY_ERROR_ISNOTEC:
          window.location.href = `${window.location.origin}#/id`;
          break;
        case LoginErrorTypes.CODE_ERROR:
          this.authErrorMessage = 'login.errors.' + LoginErrorTypes.CODE_ERROR;
          break;
      }
    });
  }

  handleLoginErrorMSAL(error: any) {

    this.authError = true;

    switch (error.status) {
      case 401:
        this.handleUnauthorizedErrorMSAL(error);
        break;
      default:
        this.authService.authErrorMessage = ""
        localStorage.removeItem(StorageKeys.ADTOKEN);
        window.location.href = window.location.origin + "#/id/auth-error/000?isAzureAD=1";

        break;
    }
  }

  handleUnauthorizedErrorMSAL(error: any) {
    let currentErrorCode = "";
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
          currentErrorCode = LoginErrorTypes.CODE_LOGIN_DISABLED
          break;
        case LoginErrorTypes.CODE_RESTRICTED_BY_SANCTION:
          currentErrorCode = LoginErrorTypes.CODE_RESTRICTED_BY_SANCTION
          break;
        case LoginErrorTypes.CODE_UNAUTHORIZED_UNASSIGNED_COUNTRY:
          currentErrorCode = LoginErrorTypes.CODE_UNAUTHORIZED_UNASSIGNED_COUNTRY
          break;
        case LoginErrorTypes.CODE_ERROR:
          currentErrorCode = LoginErrorTypes.CODE_ERROR
          break;
      }
      localStorage.removeItem(StorageKeys.ADTOKEN);
      window.location.href = window.location.origin + "#/id/auth-error/" + currentErrorCode + "?isAzureAD=1"
    });
  }
  enabledButonLogin() {
    this.submitted = false;
    this.authError = false;
    this.loginDisable = false;
  }

  showPassword() {
    this.hidePwd = !this.hidePwd
  }

  selectCountry(event: Options) {
    console.log(event)
    // this.translate.use(this.countryCode);
    this.forgotPasswordUrl = event.forgotPasswordUrl;
    this.changePasswordUrl = event.urlLoginChangePassword;
  }

  submit(loginForm: any) {

    const sessionId = this.applicationInsightsService.getSessionId();
    this.applicationInsightsService.logEvent({ name: 'IniciaSession_' + this.countryCode + "_" + this.userCode + "_" + sessionId });
    if (!loginForm.valid) {
      return;
    }

    this.sendDataLogin("");

  }

  public onClickInput() {
    this.authError = false;
  }

  validateInput(event: KeyboardEvent) {

    if (this.userType !== 'staff') {
      const pattern = /^[a-zA-Z0-9]*$/;
      //const inputChar = String.fromCharCode(event.keyCode);
      if (event.key === 'Backspace' || event.key === 'Delete' || event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Tab') {
        return;
      }

      const controlKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Shift', 'Control', 'Meta', 'Alt'];
      if (controlKeys.includes(event.key) || event.ctrlKey || event.altKey || event.metaKey) {
        return;
      }
      if (!pattern.test(event.key)) {
        event.preventDefault();
      }

      this.validateShowModelConfirmLoginIAM(event.key);
    }
  }

  validateShowModelConfirmLoginIAM(valor: string) {
    const controlKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Shift', 'Control', 'Meta', 'Alt'];

    let esTeclaPermitida = controlKeys.includes(valor);
    const codePrefix:string = this.userCode.substring(0, 2);
    let options:any = null;
    if(codePrefix.length == 2){
      options = this.appConfig.getConfig().countriesPolicy.find((z: { codePrefix: any; }) => z.codePrefix == codePrefix);
    }
    if (this.userCode?.startsWith("22") && esTeclaPermitida == false) {
      this._dataLayerService.logEvent("show_modal_confirm_country", "modal_confirm_country", "mx");
      this.openModalConfirmLoginIAM('México');
    }
    if (this.userCode?.startsWith("25") && esTeclaPermitida == false) {
      this._dataLayerService.logEvent("show_modal_confirm_country", "modal_confirm_country", "gt");
      this.openModalConfirmLoginIAM('Guatemala');
    }
    if (!options?.andino && codePrefix.length == 2 && esTeclaPermitida == false) {
      this._dataLayerService.logEvent("show_modal_confirm_country", "modal_confirm_country", options.value);
      const countriesLogin = this.appConfig.getConfig().countriesLogin.find((z: { value: any; }) => z.value == options.value);
      this.openModalConfirmLoginIAM(countriesLogin.text);
    }
  }

  blockPaste(event: ClipboardEvent) {

    if (this.userType !== 'staff') {
      const clipboardData = event.clipboardData;
      const pastedText = clipboardData!.getData('text');

      if (!/^[a-zA-Z0-9]*$/.test(pastedText)) {
        // Prevent the paste if the pasted text doesn't match the pattern
        event.preventDefault();
      }
    }
  }

  blockDrop(event: DragEvent) {

    if (this.userType !== 'staff') {
      const droppedData = event.dataTransfer!.getData('text');

      if (!/^[a-zA-Z0-9]*$/.test(droppedData)) {
        // Prevent the drop if the dropped text doesn't match the pattern
        event.preventDefault();
      }
    }
  }

  public onInputChange() {

    if (this.userType !== 'staff') {

      if (this.userCode.length >= 2) {
        const userCodePrefix = this.userCode.substring(0, 2);
        let matchingOption = null
        if (this.countryCode !== "gt" && this.countryCode !== "mx") {
          matchingOption = this.options.find(option => option.codePrefix === userCodePrefix);
        } else {
          matchingOption = this.options.find(option => option.value === this.countryCode);
        }


        if (matchingOption) {
          this.selectCountryOption(matchingOption);
        } else {
          this.countryCode = '';
          this.forgotPasswordUrl = '';
          this.changePasswordUrl = '';
        }

        this.validateShowModelConfirmLoginIAM("");
      } else {

        this.countryCode = '';
        this.forgotPasswordUrl = '';
        this.changePasswordUrl = '';

      }
    }
  }

  private selectCountryOption(selectedOption: Options) {
    this.countryCode = selectedOption.value;
    // this.translate.use(this.countryCode);
    this.forgotPasswordUrl = selectedOption.forgotPasswordUrl;
    this.changePasswordUrl = selectedOption.urlLoginChangePassword;
  }

  loadHubSpotScript() {
    const script = this.renderer.createElement('script');
    script.type = 'text/javascript';
    script.id = 'hs-script-loader';
    script.async = true;
    script.defer = true;
    script.src = '//js.hs-scripts.com/22690059.js';
    this.renderer.appendChild(document.head, script);
  }

  fetchGeoData(): void {
    /*
        this.geoipService.getIp().subscribe(
          ipResponse => {
            
            this.geoipService.getGeoData(ipResponse.ip).subscribe(
              geoData => {
                
                console.log(geoData);
              },
              geoError => {
                console.error('Error fetching geo data:', geoError);
              }
            );
          },
          ipError => {
            console.error('Error fetching IP:', ipError);
          }
        );*/
  }

  ngOnDestroy() {
    this.authService.setInLoginView(false);
    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
    }
  }

  hasFragment(url: any): boolean {
    return url.includes('#');
  }

  openModalConfirmLoginIAM(countryName: string) {
    this._dataLayerService.logEventPage("content_view", "/login/modal", "Pais_IAM");
    const modalRef = this.modalService.open(ModalConfirmCountryComponent, { centered: true });
    modalRef.componentInstance.countryName = countryName;
    modalRef.result
      .then((result) => {

        this.clearUsernNamePassword();
      })
      .catch((reason) => {
        this.clearUsernNamePassword();
      });
  }


  clearUsernNamePassword() {
    this.password = "";
    this.userCode = "";
  }

}
