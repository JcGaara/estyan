import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AppConfig } from 'src/app/app.config';
import { Options } from 'src/app/modules/custom-forms/options';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { AuthService } from '../../../auth/auth.service';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';

@Component({
    selector: 'app-switch-account',
    templateUrl: './switch-account.component.html',
    styleUrls: ['./switch-account.component.scss'],
    standalone: false
})
export class SwitchAccountComponent {

  status: boolean = false;
  public userType: string = "";
  public countryCode: string = "ec";
  public userCode: string = "";
  public authError = false;
  public idTermCondition = 0;
  public authErrorMessage = "";
  public submitted = false;
  public signupUrl = "";
  public loginDisable: boolean = false;
  public options: Options[] = [];
  public description = "";
  public isShowBackSession: boolean = false;
  private mutationObserver!: MutationObserver;

  constructor(
    public authService: AuthService,
    private _router: Router,
    private _dataLayerService: DataLayerService,
    public translate: TranslateService,
    public appConfig: AppConfig,
    private profileService: ProfileService,
    private applicationInsightsService: ApplicationInsightsService,
    private parametersService: ParametersService,
    private lastUpdateService: LastUpdateService,    
    private deniedNavigationUserService: DeniedNavigationUserService
  ) {

    localStorage.removeItem(StorageKeys.SIZE_SHOPPING_CART);
    localStorage.removeItem(StorageKeys.GP_MODAL_CREDIT_STATUS);
  }

  ngOnInit() {
    this.isShowBackSession = this.authService.getLoginType() == StorageKeys.LOGIN_TYPE_STAFF_ENTRA_ID;

    if (this.isShowBackSession) {
      const assignedCountries = JSON.parse(LocalStorageService.GetLocalStorage(StorageKeys.USER_ADDRESS_STAFF));
      const countriesCOnfig = this.appConfig.getConfig().countriesLoginStaff;
      this.options = [];
      assignedCountries.forEach((item: any) => {
        const FIND = countriesCOnfig.find((c: any) => c.value.toLowerCase() == item.toLowerCase());
        if (FIND) {
          this.options.push({
            ...FIND
          } as Options)
        }
      })

      let userName: string = this.authService.getUserNameStaff();
      let params = {
        username: userName,
      }
      this.translate.get('loginStaff.description', params).subscribe((text: string) => {
        this.description = text;
      });


    } else {
      this.options = this.appConfig.getConfig().countriesLogin;
      this.countryCode = this.authService.getCountryCodeStaff();
      if (!this.authService.isCorporative) {
        this.options = this.options.filter(x => x.value == this.authService.getCountryCodeStaff());
      }

      let userName: string = this.authService.getUserNameStaff();

      let params = {
        username: userName,
      }
      this.translate.get('loginStaff.description', params).subscribe((text: string) => {
        this.description = text;
      });

    }
  }

  ngOnDestroy() {
    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
    }
  }

  return(): void {
    this._router.navigate(["/login-staff"])
  }

  sendDataLogin(captchaResponse: any) {

    this.submitted = true;
    this.loginDisable = true;

    const values = {
      countryCode: this.countryCode.toUpperCase(),
      userCode: this.userCode,
      rc: captchaResponse,
      userType: StorageKeys.USER_TYPE_NORMAL,
    };

    this.handleSwitchAccount(values);
  }

  handleSwitchAccount(values: any) {
    this._dataLayerService.logEvent("event_view", "Cambiar cuenta", "/switch-account");
    this.status = !this.status;

    this.authService.switchAccount(values).subscribe({
      next: (response) => {
        this.handleSwitchAccountSuccess(response);
      },
      error: (error) => {
        this.handleSwitchAccountError(error);
      },
      complete: () => {
        this.submitted = false;
      },
    });
  }

  handleSwitchAccountSuccess(response: any) {
    this.authError = false;
    const { body, status } = response;

    if (status == 200) {
      const ip: string = this.authService.getIp();
      const userName: string = this.authService.getUserNameStaff();
      const loginType: string = this.authService.getLoginType();
      const sessionId = this.applicationInsightsService.getSessionId();
      this.authService.generateTransactionId(body.transactionId, sessionId);
      const isAssistant = body.data.isAssistant || false;

      this.authService.storeUserData(
        userName,
        StorageKeys.SESSION_STATUS_OK,
        StorageKeys.USER_TYPE_STAFF,
        body.data.token,
        this.countryCode,
        isAssistant ? body.data.directorCode : this.userCode,
        body.data.timeExpire,
        ip,
        false,
        isAssistant,
        loginType,
        isAssistant ? body.data.assistantUserCode : null,
        isAssistant ? body.data.assistantCountry : null
      );

      this.getProfileAndRedirect();
    }
  }

  getProfileAndRedirect() {


    localStorage.removeItem(StorageKeys.GP_LIST);
    localStorage.removeItem(StorageKeys.LAST_UPDATE_DATE);
    localStorage.removeItem(StorageKeys.HOME_DATA);
    localStorage.removeItem(StorageKeys.HOME_ME);
    localStorage.removeItem(StorageKeys.SEGUIMIENTO_DATA);
    localStorage.removeItem(StorageKeys.GP_INCORPORA_Y_GANA_PARTICIPANTS_LIST);
    localStorage.removeItem(StorageKeys.GP_PARAMETERS);
    localStorage.removeItem(StorageKeys.GP_CURRENT_CAMPAIGN);
    localStorage.removeItem(StorageKeys.GP_NEXT_CAMPAIGN);
    localStorage.removeItem(StorageKeys.PREMIO_GANAMAS_DATA);
    localStorage.removeItem(StorageKeys.WINNINGSTART_BANNER);


    this.profileService.getProfileBackend().subscribe({
      next: async (response: any) => {
        const { data }: any = response.body;

        this.profileService.setDataProfileLocalStorage(data);
        this.profileService.asigUserData(data);

        await this.parametersService.loadDataParameters();

        await this.lastUpdateService.getLastUpdateInit(StorageKeys.INIT_HOME)
        // Redireccionar
        this.authService.stateModalTyC = false;

        this.loginDisable = false;
        
        this.deniedNavigationUserService.loadRoleNavigationConfig();
        window.location.href = "/#/inicio";
        //this._router.navigate(['/inicio']);
      },
      error: (error: any) => {
        console.error(error);
        this.handleProfileError();
      },
      complete: () => {
        this.enabledButonLogin();
      },
    });
  }

  handleProfileError() {
    console.error('Ocurrió un error al obtener el perfil.');

    this.authError = true;
    this.submitted = false;
    this.loginDisable = false;
    this.authErrorMessage = 'Ocurrió un error al obtener el perfil.';
  }

  handleSwitchAccountError(error: any) {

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
      case 404:
        this.authErrorMessage = 'Consultora no encontrada';
        break;
      default:
        this.authErrorMessage = 'Ocurrió un error al procesar la petición.';
        break;
    }
  }


  handleUnauthorizedError(error: any) {
    this.authErrorMessage = 'Usuario y contraseña no coinciden, por favor, vuelve a intentarlo';
    const arrErrors = error.error.Errors;

    arrErrors.forEach((err: any) => {
      switch (err.code) {
        case '001':
          this.authErrorMessage = 'No se pudo validar el dispositivo cliente';
          break;
        case '003':
          this.authErrorMessage = `Muchas gracias por tu interés en la herramienta. Regístrate en el siguiente <a class="link" href="${this.signupUrl}" target="_blank">link</a> para poder participar próximamente!`;
          break;
        case '005':
          this.authErrorMessage = 'Número de intentos excedido. Comunícate con el Call Center.';
          break;
        case '006':
        case '007':
          this.authErrorMessage = 'La aplicación no está disponible para ti. Comunícate con el Call Center.';
          break;
        case '999':
          this.authErrorMessage = 'Ocurrió un error al procesar la petición.';
          break;
      }
    });
  }

  enabledButonLogin() {
    this.submitted = false;
    this.authError = false;
    this.loginDisable = false;
  }

  selectCountry() {
    this.translate.use(this.countryCode);
  }


  submit(loginForm: any) {

    if (!loginForm.valid) {
      return;
    }

    this.sendDataLogin("");
  }

  public onClickInput() {
    this.authError = false;
  }

}

