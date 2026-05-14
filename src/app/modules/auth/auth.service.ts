import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { firstValueFrom, Observable, of, Subject, Subscription, throwError } from 'rxjs';
import { catchError, delay, finalize } from 'rxjs/operators';
import { CountryCodeSharedServices } from 'src/app/shared/services/country-code-shared.services';
import { GeneralService } from 'src/app/shared/services/general.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { AppConfig } from '../../app.config';
import { Router } from '@angular/router';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';

dayjs.extend(utc); // <-- 3. Extiende dayjs con el plugin.
export interface UserResponseDtoApi {
  name: string;
  token: string;
  timeExpire: any;
  idTermsConditions: string;
  termsConditions: string;
  isCorporative: Boolean;
  isAssistant: Boolean;
  countryCode: string;
  directorCode: string;
  assistantUserCode: string | null;
  assistantCountry: string | null;
  loginType: string;

}

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  stateIntro: boolean = false;
  stateModalTyC: boolean = false;
  isTycRejected: boolean = false
  stateModalSwitchAccount: boolean = false;
  stateOrderDecisionMOdal: boolean = false;
  termsText: string = "";
  idTermCondition = "0";
  damData: any
  redirectUrl = "";

  isInLoginView = false;

  private logoutNotifier = new Subject<void>();
  tokenSubscription = new Subscription();

  inactivityTimer: any;
  authErrorMessage = "";

  isRestrictedBySanction: boolean = false;

  private readonly EXPIRATION_KEY_SUFFIX = '_exp';


  constructor(
    private http: HttpClient,
    public appConfig: AppConfig,
    public generalService: GeneralService,
    private countryCodeSharedServices: CountryCodeSharedServices,
    private router: Router,
    private applicationInsightsService: ApplicationInsightsService,
  ) {
  }

  setInLoginView(isInLoginView: boolean) {
    this.isInLoginView = isInLoginView;
  }

  login(formData: any): Observable<any> {

    let userCode: string = formData.userCode;
    let data = {
      userName: userCode.trim(),
      password: formData.password,
      userType: formData.userType === 'staff' ? StorageKeys.USER_TYPE_STAFF : StorageKeys.USER_TYPE_NORMAL
    }

    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'country-code': formData.countryCode,
      'client-version': '1.0',
      'rc': formData.rc
    })

    return this.http.post(
      this.appConfig.getConfig().api.ggpGw + HttpUrls.AUTENTICACION_LOGIN,
      data, {
      headers,
      observe: "response",
      withCredentials: true
    }).pipe(
      catchError(this.handleError)
    );
  }


  loginAzureAD(token: any): Observable<any> {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'client-version': '1.0',
      'authorization': 'Bearer ' + token
    })
    return this.http.post(
      this.appConfig.getConfig().api.ggpGw + HttpUrls.AUTENTICACION_AZURE_ENTRA_ID_LOGIN,
      {}, {
      headers,
      observe: "response"
    }).pipe(
      catchError(this.handleError)
    );
  }


  loginb2c(token: any, country: string | null | undefined): Observable<any> {
    let countryCode = country?.toUpperCase();
    if (countryCode == '' || countryCode == null || countryCode == undefined)
      countryCode = LocalStorageService.GetLocalStorageWithExpire(StorageKeys.GEOLOCATION_COUNTRY_CODE);

    countryCode = countryCode !== '' ? countryCode : 'MX';


    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'country-code': countryCode,
      'client-version': '1.0',
      'authorization': 'Bearer ' + token
    })

    return this.http.post(
      this.appConfig.getConfig().api.ggpGw + HttpUrls.AUTENTICACION_B2C_LOGIN,
      {}, {
      headers,
      observe: "response"
    }).pipe(
      catchError(this.handleError)
    );
  }

  switchAccount(formData: any): Observable<any> {

    let data = {
      userName: formData.userCode,
      countryCode: formData.countryCode
    }

    const token = this.getTokenStaff();
    const ip = this.getIp();

    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'country-code': formData.countryCode,
      'client-version': '1.0',
      'rc': formData.rc,
      'Authorization': 'Bearer ' + token,
      'client-ip': ip,
    })
    this.logoutNotifier.next();
    return this.http.post(
      this.appConfig.getConfig().api.ggpGw + HttpUrls.AUTENTICACION_SWITCH_ACCOUNT,
      data, {
      headers,
      observe: "response",
      withCredentials: true
    }).pipe(
      catchError(this.handleError)
    );
  }


  storeUserData(userName: string, sessionStatus: string, userType: number, token: any, countryCode: any, userCode: any, timeExpire: any, ip: string, isCorporative: Boolean, isAssistant: Boolean,
    loginType: string, userCodeAssis: string | null = null, countryCodeAssis: string | null = null) {

    this.countryCodeSharedServices.updateSharedVariable(countryCode);
    LocalStorageService.SetLocalStorage(StorageKeys.USER_NAME, userName);
    LocalStorageService.SetLocalStorage(StorageKeys.USER_CODE, userCode);
    LocalStorageService.SetLocalStorage(StorageKeys.COUNTRY_CODE, countryCode);
    LocalStorageService.SetLocalStorage(StorageKeys.SESSION_STATUS, sessionStatus);
    LocalStorageService.SetLocalStorage(StorageKeys.USER_TYPE, userType.toString());
    LocalStorageService.SetLocalStorage(StorageKeys.TOKEN, token);
    LocalStorageService.SetLocalStorage(StorageKeys.TIME_EXPIRE, timeExpire);
    LocalStorageService.SetLocalStorage(StorageKeys.IP, ip);
    this.isAssistant = isAssistant || false;
    if (this.isAssistant) {
      LocalStorageService.SetLocalStorage(StorageKeys.USER_CODE_ASSIS_READONLY, userCodeAssis!);
      LocalStorageService.SetLocalStorage(StorageKeys.COUNTRY_CODE_ASSIST, countryCodeAssis!);
    }

    if (userType == StorageKeys.USER_TYPE_STAFF) {
      if (sessionStatus == StorageKeys.SESSION_STATUS_PENDING) {
        LocalStorageService.SetLocalStorage(StorageKeys.USER_CODE_STAFF, userCode);
        LocalStorageService.SetLocalStorage(StorageKeys.USER_NAME_STAFF, userName);
        LocalStorageService.SetLocalStorage(StorageKeys.TOKEN_STAFF, token);
        LocalStorageService.SetLocalStorage(StorageKeys.TIME_EXPIRE_STAFF, timeExpire);
        LocalStorageService.SetLocalStorage(StorageKeys.COUNTRY_CODE_STAFF, countryCode);
        this.isCorporative = isCorporative;
      }
    }

    localStorage.removeItem(StorageKeys.GP_LIST);
    localStorage.removeItem(StorageKeys.LAST_UPDATE_DATE);
    localStorage.removeItem(StorageKeys.LAST_UPDATE_DATE_INIT);
    localStorage.removeItem(StorageKeys.HOME_DATA);
    localStorage.removeItem(StorageKeys.HOME_ME);
    localStorage.removeItem(StorageKeys.SEGUIMIENTO_DATA);
    localStorage.removeItem(StorageKeys.GP_INCORPORA_Y_GANA_PARTICIPANTS_LIST);
    localStorage.removeItem(StorageKeys.GP_PARAMETERS);
    localStorage.removeItem(StorageKeys.GP_CURRENT_CAMPAIGN);
    localStorage.removeItem(StorageKeys.GP_NEXT_CAMPAIGN);
    localStorage.removeItem(StorageKeys.LOGOUT_STATUS);
    sessionStorage.removeItem("campaign");
    sessionStorage.removeItem("week");


    //if(countryCode != null && countryCode.toLowerCase() == 'mx'){
    LocalStorageService.SetLocalStorage(StorageKeys.LOGIN_TYPE, loginType);
    //}else{
    //LocalStorageService.SetLocalStorage(StorageKeys.LOGIN_TYPE, StorageKeys.LOGIN_TYPE_GGP);
    //}
  }




  expirationCounter(timeout: any) {

    /*
    if (LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN)) return; // Si es B2C no usar este contador
    this.tokenSubscription.unsubscribe();
    */
    
    if (this.tokenSubscription && !this.tokenSubscription.closed) {
      this.tokenSubscription.unsubscribe();
    }

    this.tokenSubscription = of(null).pipe(delay(timeout)).subscribe((expired) => {
      const userCode: string = this.getUserCode();
      const sessionId = this.applicationInsightsService.getSessionId();
      this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_AuthService_expirationCounter_${userCode}_${sessionId}` });

      this.router.navigate(['/auth/logout']);
    });

  }


  /**
   * @see Ver archivo src\assets\logout-redirect\logoutb2c.html y editar metodo redirectToLogout (ambos metodos deben estar homologados)
   */
  logout(): void {
    const introState = LocalStorageService.GetLocalStorage(StorageKeys.GP_MODAL_INTRODUCCION)
    const onboarding = LocalStorageService.GetLocalStorage(StorageKeys.ONBOARDING)
    const onboardingData = LocalStorageService.GetLocalStorage(StorageKeys.ONBOARDING_DATA )


    
    const geolocationCountryCode = LocalStorageService.GetLocalStorage(StorageKeys.GEOLOCATION_COUNTRY_CODE);
    const geolocationCountryCodeExp = localStorage.getItem(StorageKeys.GEOLOCATION_COUNTRY_CODE + this.EXPIRATION_KEY_SUFFIX);

    const loginType = localStorage.getItem(StorageKeys.LOGIN_TYPE);
    //localStorage.clear();

    if (onboarding) {
      LocalStorageService.SetLocalStorage(StorageKeys.ONBOARDING, onboarding)
    }
    if (onboardingData) {
      LocalStorageService.SetLocalStorage(StorageKeys.ONBOARDING_DATA, onboardingData)
    }
    if (introState) {
      LocalStorageService.SetLocalStorage(StorageKeys.GP_MODAL_INTRODUCCION, introState)
    }

    if (geolocationCountryCode) {
      LocalStorageService.SetLocalStorage(StorageKeys.GEOLOCATION_COUNTRY_CODE, geolocationCountryCode)
      localStorage.setItem(StorageKeys.GEOLOCATION_COUNTRY_CODE + this.EXPIRATION_KEY_SUFFIX, geolocationCountryCodeExp!)
    }
    sessionStorage.clear();
    this.tokenSubscription.unsubscribe();
    this.generalService.toggleCards = false;

    // Notificar a otras pestañas que la sesión se ha cerrado
    LocalStorageService.SetLocalStorage(StorageKeys.LOGOUT_STATUS, 'true');
    localStorage.setItem(StorageKeys.LOGIN_TYPE, loginType ?? "");


    this.logoutNotifier.next();
  }

  get getUrlLogout(): string {
    return this.getUserType() === StorageKeys.USER_TYPE_STAFF.toString() ? 'login-staff' : '';
  }

  isAuthenticated(path: any): boolean {

    const timeExpire = LocalStorageService.GetLocalStorage(StorageKeys.TIME_EXPIRE);
    const hasToken = LocalStorageService.GetLocalStorage(StorageKeys.TOKEN) !== '';
    const sessionStatus = LocalStorageService.GetLocalStorage(StorageKeys.SESSION_STATUS);

    if (timeExpire) {
      const timeout = dayjs(timeExpire).utc().diff(dayjs().utc(), 'seconds') * 1000;
      this.expirationCounter(timeout);
    }

    const pathSessionStatusPending = [
      "/switch-account",
      "/terminos-y-condiciones",
      "/external"
    ]

    if (hasToken) {
      if (pathSessionStatusPending.includes(path)) {
        if (sessionStatus === StorageKeys.SESSION_STATUS_PENDING) {
          return true;
        } else {
          return false;
        }
      }
      if (sessionStatus === StorageKeys.SESSION_STATUS_OK) {
        return true;
      }
    }

    return false;
  }

  getSessionStatus(): any {
    const sessionStatus = LocalStorageService.GetLocalStorage(StorageKeys.SESSION_STATUS) || "";
    return sessionStatus;
  }

  setSessionStatus(sessionStatus: string) {
    if (sessionStatus != "") {
      LocalStorageService.SetLocalStorage(StorageKeys.SESSION_STATUS, sessionStatus);
    }
  }

  getB2CToken(): string {
    const token = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN) || "";
    return token;
  }

  getToken(): string {
    const token = LocalStorageService.GetLocalStorage(StorageKeys.TOKEN) || "";
    return token;
  }

  getTokenStaff(): string {
    const token = LocalStorageService.GetLocalStorage(StorageKeys.TOKEN_STAFF) || "";
    return token;
  }

  getTokenExpire(): string {
    const token = LocalStorageService.GetLocalStorage(StorageKeys.TIME_EXPIRE) || "";
    return token;
  }

  getCountryCode(): any {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || LocalStorageService.GetLocalStorageWithExpire(StorageKeys.GEOLOCATION_COUNTRY_CODE) || "";
    //const countryCode = "gt"
    return countryCode?.toLowerCase();
  }

  getCountryCodeAssist(): any {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE_ASSIST) || "";
    return countryCode;
  }


  getLocaleID(): any {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }

  getCountryCodeStaff(): any {
    const countryCodeStaff = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    console.log("countryCodeStaff", countryCodeStaff)

    return countryCodeStaff;
  }

  getUserCode(): any {
    const userCode = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE) || "";
    return userCode;
  }

  setUserCode(userCode: any) {
    LocalStorageService.SetLocalStorage(StorageKeys.USER_CODE, userCode);
  }




  getUserCodeAssis(): any {
    const userCodeAssis = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE_ASSIS_READONLY) || "";
    return userCodeAssis;
  }

  getUserCodeStaff(): any {
    const userCodeStaff = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE_STAFF) || "";
    return userCodeStaff;
  }

  getIp(): any {
    const ip = LocalStorageService.GetLocalStorage(StorageKeys.IP) || "";
    return ip;
  }

  getTransactionId(): any {
    const transactionId = LocalStorageService.GetLocalStorage(StorageKeys.TRANSACTION_ID) || "";
    return transactionId;
  }

  setTransactionId(transactionId: string): any {
    if (transactionId != "") {
      LocalStorageService.SetLocalStorage(StorageKeys.TRANSACTION_ID, transactionId);
    }
  }

  generateTransactionId(transactionId: string, sessionId: any) {
    let transactionIdGenerate = `${sessionId}_${transactionId}`;
    if (transactionIdGenerate.length > 50)
      transactionIdGenerate = transactionIdGenerate.substring(0, 50);
    this.setTransactionId(transactionIdGenerate);

    return transactionIdGenerate;
  }

  setIp(ip: string) {
    if (ip != "") {
      LocalStorageService.SetLocalStorage(StorageKeys.IP, ip);
    }
  }

  getUserName(): any {
    const userName = LocalStorageService.GetLocalStorage(StorageKeys.USER_NAME) || "";
    return userName;
  }

  getUserNameStaff(): any {
    const userName = LocalStorageService.GetLocalStorage(StorageKeys.USER_NAME_STAFF) || "";
    return userName;
  }
  getLoginType(): any {
    const userName = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE) || "";
    return userName;
  }
  get isCorporative(): Boolean {
    return Boolean(JSON.parse(LocalStorageService.GetLocalStorage(StorageKeys.IS_CORPORATIVE))) || false
  }

  set isCorporative(value: any) {
    LocalStorageService.SetLocalStorage(StorageKeys.IS_CORPORATIVE, value?.toString());
  }

  get isAssistant(): Boolean {
    return Boolean(JSON.parse(LocalStorageService.GetLocalStorage(StorageKeys.IS_ASSISTANT))) || false
  }

  set isAssistant(value: any) {
    LocalStorageService.SetLocalStorage(StorageKeys.IS_ASSISTANT, value.toString());
  }

  getUserType(): any {
    const userType = LocalStorageService.GetLocalStorage(StorageKeys.USER_TYPE) || "";
    return userType;
  }

  getUserTitleCode(): any {
    const userTitleCode = LocalStorageService.GetLocalStorage(StorageKeys.USER_TITLE_CODE) || "";
    return userTitleCode;
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => { return error });
  }

  acceptTerminos() {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.AUTENTICACION_USER_TERMS_CONDITIONS, { idTermCondition: this.idTermCondition })
  }

  getAndSaveIpFromUrlExternal(): void {
    if (this.appConfig.getConfig().ipExterna.status) {
      let ip: string = '';
      this.getClientIP()
        .pipe(
          catchError(error => {
            ip = '';
            return error;
          }),
          finalize(() => {
            this.setIp(ip);
          }))
        .subscribe(resp => {
          ip = resp.ip;
        });
    }
  }

  set modalIntroduccion(value: boolean) {
    LocalStorageService.SetLocalStorage(StorageKeys.GP_MODAL_INTRODUCCION, value.toString());
  }

  get modalIntroduccion(): boolean {
    return Boolean(JSON.parse(LocalStorageService.GetLocalStorage(StorageKeys.GP_MODAL_INTRODUCCION) || 'false'));
  }

  getClientIP(): Observable<any> {
    return this.http.get(this.appConfig.getConfig().ipExterna.url);
  }

  isStaff() {
    let isStaff = false;
    if (this.getUserType() == StorageKeys.USER_TYPE_STAFF.toString()) {
      isStaff = true;
    } else {
      isStaff = false;
    }

    return isStaff;
  }

  async generateTokenSatelite(applicationCode: string, consultantCode?: string | null) {
    let request: any = {
      applicationCode: applicationCode,
      isAssistant: this.isAssistant,
      userCodeAssistant: this.getUserCodeAssis(),
      countryCodeAssistant: this.getCountryCodeAssist()
    }
    if (consultantCode) {
      request = {
        ...request,
        consultantCode: consultantCode
      }
    }
    let requestData = this.http.post<any>(this.appConfig.getConfig().api.ggpGw + HttpUrls.AUTENTICACION_GENERA_TOKEN_SATELITE, request);
    return await firstValueFrom(requestData);

  }

  generateUrlMisHerramientas() {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.URL_APP_ACQUIA, {}, { observe: "response" });
  }

  async generateUrlMisCursos() {
    let requestData = this.http.get<any>(this.appConfig.getConfig().api.ggpGw + HttpUrls.URL_APP_MIS_CURSOS)
    return await firstValueFrom(requestData);
  }

  getLogoutNotifier() {
    return this.logoutNotifier.asObservable();
  }

  isAndinoCountry() {
    let obj = this.getCountryCode() && (this.appConfig.getConfig().countriesPolicy.find((z: { andino: any; value: any }) => z.value == this.getCountryCode())?.andino ?? false);
    return obj;
  }

  isDamB2c() {
    let obj = this.getCountryCode() && (this.appConfig.getConfig().countriesPolicy.find((z: { dam_b2c: any; value: any }) => z.value == this.getCountryCode())?.dam_b2c ?? false);
    return obj;
  }

  isPeruCountry() {
    return this.getCountryCode() && this.getCountryCode().toLowerCase() === 'pe';
  }

  isPeruCountryTEC() {
    return this.isPeruCountry() && !this.isAndinoCountry();
  }

  isCountryNewVersion() {
    let countriesNewVersion = this.appConfig.getConfig().countriesNewVersion;
    let result = countriesNewVersion.findIndex((z: any) => z.toLowerCase() === this.getCountryCode().toLowerCase());
    return result > -1;
  }

  getCEMSLabel(): string {
    return !this.isAndinoCountry() ? 'CES' : 'CEMS';
  }

  get isThemeTEC() {

    let countryCode = "";
    countryCode = this.getCountryCode().toLowerCase();
    let obj = this.appConfig.getConfig().countriesLogin.find((z: { value: any; }) => z.value == countryCode);

    if (obj && obj.desktop_theme == "TEC") {
      return true
    }
    return false
  }

  isSharedButtonEnabled() {


    let result = this.appConfig.getConfig().countriesLogin.find((z: { sharedButton: any; value: any }) => z.value == this.getCountryCode())?.sharedButton ?? false;
    return result;
  }

  generateUrlMaterialesCampanna(code: string) {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.URL_APP_MATERIAL_CAMPANNA + "/" + code, {}, { observe: "response" });
  }

  isCountryTEC() {
    return !this.isAndinoCountry();
  }

}
