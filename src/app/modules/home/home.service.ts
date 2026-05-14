import { HttpClient } from "@angular/common/http";
import { Injectable } from '@angular/core';
import dayjs from 'dayjs';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { CurrentCampaign } from 'src/app/shared/models/currentcampaign';
import { HomeResponseDto } from 'src/app/shared/models/home-response-dto';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ScrollChunksCompleteervice } from 'src/app/shared/services/scroll-chunks-complete.service';
import { BANNER_TYPES, BannerTypes, CardTypes, HOME_APPLICATION_SCROLL, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { AppConfig } from '../../app.config';
import { AuthService } from '../auth/auth.service';
import { BannerCarouseCompleteService } from "src/app/shared/services/banner-carousel-complete.service";
import { ParametersService } from "src/app/shared/services/parameters.service";
import { ProfileService } from "../layout/profile.service";
import { DeudaConsultoraResponse } from "src/app/shared/models/deuda-consultora-response";
import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  step: any = 0;
  currentStep = 0;
  stadoIn: any = 0;
  ipAdress: any = ''

  searchTerm = "";

  public fistsOrders: any[] = [];
  public fistsOrdersAll: any[] = [];
  public debtors: any[] = [];
  public debtorsAll: any[] = [];
  public improve_im: any[] = [];
  public repeaters: any = [];
  public repeatersAll: any = [];
  public retener: any = [];
  public retenerAll: any = [];
  public campaign: any = "";
  public week: any = "";
  public dataInactivas: any = [];
  public dataInactivasAll: any = [];
  public dataReminders: any = [];
  public dataFenix: any = [];
  public dataFenixAll: any = [];
  public dataInicioGanador: any = [];
  public dataInicioGanadorAll: any = [];
  public dataPremiosGanamas: any = [];
  public currentcampaign: CurrentCampaign | null = null;
  public nextcampaign: any = "";
  public toggleCards: any = true;
  public winningStartBanner: any | null = null;
  public winningStartBannerComplete: boolean = false;
  public BannerCarouselComplete: boolean = false;
  public dataWinningStartProduct: any = [];
  public dataMaterials: any = [];
  public dataMessages: any = [];
  public carouselBanner: any = [];
  public carouselOrdersTracker: any = [];
  public carouselWinningStartBanner: any = {};
  private dataHomeSubject = new BehaviorSubject<HomeResponseDto | null>(null);
  dataHome$ = this.dataHomeSubject.asObservable();
  private onboardingDataSubject = new BehaviorSubject<any | null>(null);
  onboardingData$ = this.onboardingDataSubject.asObservable();
  private dataCurrentCampaignSubject = new BehaviorSubject<CurrentCampaign | null>(null);
  currentCampaign$ = this.dataCurrentCampaignSubject.asObservable();
  private dataMaterialSubject = new BehaviorSubject<[] | null>(null);
  material$ = this.dataMaterialSubject.asObservable();
  private dataMessagesSubject = new BehaviorSubject<[] | null>(null);

  constructor(private http: HttpClient, public appConfig: AppConfig, public authService: AuthService,
    private scrollChunksCompleteervice: ScrollChunksCompleteervice,
    private bannerCarouseCompleteService: BannerCarouseCompleteService,
    private parametersService: ParametersService,
    public profileService: ProfileService
  ) {
    this.authService.getLogoutNotifier().subscribe(() => {
      this.initialiceData()
    });
  }

  initialiceData() {
    this.fistsOrders = [];
    this.fistsOrdersAll = [];
    this.debtors = [];
    this.debtorsAll = [];
    this.improve_im = [];
    this.repeaters = [];
    this.repeatersAll = [];
    this.retener = [];
    this.retenerAll = [];
    this.campaign = "";
    this.week = "";
    this.dataInactivas = [];
    this.dataInactivasAll = [];
    this.dataReminders = [];
    this.dataFenix = [];
    this.dataFenixAll = [];
    this.dataInicioGanador = [];
    this.dataInicioGanadorAll = [];
    this.currentcampaign = null;
    this.carouselBanner = [];
    this.carouselOrdersTracker = [];
    this.carouselWinningStartBanner = {};
    this.BannerCarouselComplete = false;


    this.toggleCards = true;
  }
  async getCurrentCampaignBackend() {
    try {
      let requestData = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CURRENT_CAMPAIGN);
      let data: any = await firstValueFrom(requestData);
      this.currentcampaign = data.data;
      this.dataCurrentCampaignSubject.next(this.currentcampaign);
      LocalStorageService.SetLocalStorage(StorageKeys.GP_CURRENT_CAMPAIGN, JSON.stringify(data.data));
      this.campaign = this.currentcampaign?.code.substring(0, 3);

      this.campaign = this.campaign?.replace('C0', 'C')

      this.week = this.currentcampaign?.weekCampaign.replace("0", "");
      sessionStorage.setItem("campaign", this.campaign);
      sessionStorage.setItem("week", this.week);
      if (this.profileService.userData.Periods.length == 0) {
        this.profileService.userData.Periods.push(`${this.currentcampaign?.code}_${this.currentcampaign?.weekCampaignNumber}`);
        LocalStorageService.SetLocalStorage(StorageKeys.GP_CURRENT_LIST_CAMPAIGNS, this.profileService.userData.Periods.join(','));
      }
    } catch (error) {
      console.error('Error fetching current campaign from backend:', error);
    }
  }

  async getCurrentCampaignFromLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_CURRENT_CAMPAIGN) || "{}";
    if (jsonData != '{}') {
      this.currentcampaign = JSON.parse(jsonData);
    } else {
      this.currentcampaign = null
    }
    this.dataCurrentCampaignSubject.next(this.currentcampaign);
  }

  async getCurrentCampaignFromLocalStorageOrBackend() {

    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_CURRENT_CAMPAIGN) || "{}";
    if (jsonData === "{}") {
      await this.getCurrentCampaignBackend();
    } else {
      this.currentcampaign = JSON.parse(jsonData);
      this.dataCurrentCampaignSubject.next(this.currentcampaign);
    }
  }


  async getNextCampaignBackend() {
    try {
      let requestData = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_NEXT_CAMPAIGN);
      let data: any = await firstValueFrom(requestData);
      this.nextcampaign = data.data;
      LocalStorageService.SetLocalStorage(StorageKeys.GP_NEXT_CAMPAIGN, JSON.stringify(data.data));
    } catch (error) {
      console.error('Error fetching next campaign from backend:', error);
    }
  }


  async getNextCampaignFromLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_NEXT_CAMPAIGN) || "{}";
    if (jsonData != '{}') {
      this.nextcampaign = JSON.parse(jsonData);
    } else {
      this.nextcampaign = null
    }
  }

  async getNextCampaignFromLocalStorageOrBackend() {

    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_NEXT_CAMPAIGN) || "{}";
    if (jsonData === "{}") {
      await this.getNextCampaignBackend();
    } else {
      this.getNextCampaignFromLocalStorage();
    }
  }

  get dataHome(): HomeResponseDto | null {
    return this.dataHomeSubject.value;
  }

  private setDataHome(data: HomeResponseDto | null) {
    this.dataHomeSubject.next(data);
  }

  private setOnboardingData(data: any | null) {
    this.onboardingDataSubject.next(data);
  }

  async getHomeDataBackend(): Promise<void> {
    try {
      let requestData = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_HOME);
      let data: any = await firstValueFrom(requestData);
      this.setDataHome(data.data);
      LocalStorageService.SetLocalStorage(StorageKeys.HOME_DATA, JSON.stringify(data.data));
    } catch (error) {
      console.error('Error fetching home data from backend:', error);
      this.setDataHome(null);
    }
  }

  getHomeDataFromLocalStorage(): void {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.HOME_DATA) || "{}";
    if (jsonData !== '{}') {
      this.setDataHome(JSON.parse(jsonData));
    } else {
      this.setDataHome(null);
    }
  }

  async getHomeDataFromLocalStorageOrBackend(): Promise<void> {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.HOME_DATA) || "{}";
    if (jsonData === "{}") {
      await this.getHomeDataBackend();
    } else {
      this.getHomeDataFromLocalStorage();
    }
  }

  clearHomeDataSubject(): void {
    this.setDataHome(null);
  }

  getOnboardingBackend(): void {

    this.http
      .get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_ONBOARDING)
      .subscribe({
        next: (response: any) => {
          this.setOnboardingData(response.data);
          LocalStorageService.SetLocalStorage(
            StorageKeys.ONBOARDING_DATA,
            JSON.stringify(response.data)
          );
        },
        error: (error) => {
          console.error('Error fetching onboarding data from backend:', error);
          this.setOnboardingData(null);
        },
      });


  }

  getOnboardingFromLocalStorage(): void {
    const jsonData = LocalStorageService.GetLocalStorage(StorageKeys.ONBOARDING_DATA) || "{}";
    if (jsonData !== '{}') {
      this.setOnboardingData(JSON.parse(jsonData));
    } else {
      this.setOnboardingData(null);
    }
  }

  getOnboardingFromLocalStorageOrBackend(): void {
    const jsonData = LocalStorageService.GetLocalStorage(StorageKeys.ONBOARDING_DATA) || "{}";
    if (jsonData === "{}") {
      this.getOnboardingBackend();
    } else {
      this.getOnboardingFromLocalStorage();
    }
  }

  async getHomeCampaign() {
    if (sessionStorage.getItem("campaign") != null) {
      this.campaign = sessionStorage.getItem("campaign");
      this.week = sessionStorage.getItem("week");
      return { campaign: this.campaign, week: this.week };
    }
    return null;
  }

  private dataInactivasLoadingSubject = new BehaviorSubject<boolean>(true);
  dataInactivasLoading$ = this.dataInactivasLoadingSubject.asObservable();

  getDataInactivos() {
    this.dataInactivasLoadingSubject.next(true);

    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_REACTIVE + "/" + myuuid,
    ).subscribe({
      next: (response) => {

        let dataInactiva: any = response;
        this.dataInactivas = dataInactiva.data;
        this.dataInactivasAll = dataInactiva.data;
        this.applyFilters(CardTypes.REACTIVE);
        this.dataInactivasLoadingSubject.next(false);
      },
      error: (e: any) => {
        console.log(e);
        this.dataInactivasLoadingSubject.next(false);
      },
    })
  }

  //codigo solo para contacto por whatsapp - depurar mas adelante
  SendIconWhatsApp(codigoConsultora: any, codigoOpcion: any) {

    const params = {
      codigoConsultora: codigoConsultora,
      codigoOpcion: codigoOpcion,
      tipoContacto: 1
    }

    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.USER_SET_EVENTO_CONTACTO_CONSULTORA, params)
  }

  SendEventoContactConsultora(codigoConsultora: any, codigoOpcion: any, contactType: any) {

    const params = {
      codigoConsultora: codigoConsultora,
      codigoOpcion: codigoOpcion,
      tipoContacto: contactType
    }
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.USER_SET_EVENTO_CONTACTO_CONSULTORA, params)
  }

  private dataPrimerosPedidosLoadingSubject = new BehaviorSubject<boolean>(true);
  dataPrimerosPedidosLoading$ = this.dataPrimerosPedidosLoadingSubject.asObservable();

  getDataPrimerosPedidos() {
    this.dataPrimerosPedidosLoadingSubject.next(true);

    let myuuid = CommonUtils.generateUuid();

    this.http.get(
      this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_FIRSTORDER + "/" + myuuid, { observe: "response" }).subscribe({
        next: (response) => {
          let { data }: any = response.body;
          if (response.status == 200) {
            this.fistsOrders = data
            this.fistsOrdersAll = data
            this.applyFilters(CardTypes.FIRSTORDER);
          }
          this.dataPrimerosPedidosLoadingSubject.next(false);
        },
        error: (e) => {
          console.log(e);
          this.dataPrimerosPedidosLoadingSubject.next(false);
        },
      })
  }



  private dataRetenerLoadingSubject = new BehaviorSubject<boolean>(true);
  dataRetenerLoading$ = this.dataRetenerLoadingSubject.asObservable();

  getDataRetener() {
    this.dataRetenerLoadingSubject.next(true);
    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_RETAIN + "/" + myuuid, {
      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;

        if (response.status == 200) {
          this.retener = data;
          this.retenerAll = data;
          this.applyFilters(CardTypes.RETAIN);
        }
        this.dataRetenerLoadingSubject.next(false);
      },
      error: (e) => {
        console.log(e);
        this.dataRetenerLoadingSubject.next(false);
      },
    })
  }

  private dataRepitentesLoadingSubject = new BehaviorSubject<boolean>(true);
  dataRepitentesLoading$ = this.dataRepitentesLoadingSubject.asObservable();

  getDataRepitentes() {
    this.dataRepitentesLoadingSubject.next(true);

    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_ACTIVE + "/" + myuuid, {

      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;

        if (response.status == 200) {
          this.repeaters = data
          this.repeatersAll = data
          this.applyFilters(CardTypes.ACTIVE);
        }
        this.dataRepitentesLoadingSubject.next(false);
      },
      error: (e) => {
        console.log(e);
        this.dataRepitentesLoadingSubject.next(false);
      },
    })
  }

  private dataDeudaCampanaLoadingSubject = new BehaviorSubject<boolean>(true);
  dataDeudaCampanaLoading$ = this.dataDeudaCampanaLoadingSubject.asObservable();

  getDataDeudaCampana() {
    this.dataDeudaCampanaLoadingSubject.next(true);

    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_DEBTORS + "/" + myuuid, {
      // headers: header,
      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;

        if (response.status == 200) {
          this.debtors = data
          this.debtorsAll = data
          this.applyFilters(CardTypes.DEBTORS);
        }
        this.dataDeudaCampanaLoadingSubject.next(false);
      },
      error: (e) => {
        console.log(e);
        this.dataDeudaCampanaLoadingSubject.next(false);
      },
    })
  }

  private dataControlaTuImLoadingSubject = new BehaviorSubject<boolean>(true);
  dataControlaTuImLoading$ = this.dataControlaTuImLoadingSubject.asObservable();

  getDataControlaTuIM() {
    this.dataControlaTuImLoadingSubject.next(true);

    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_DEBTORSTOIMPROVEIM + "/" + myuuid, {
      // headers: header,
      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;

        if (response.status == 200) {
          this.improve_im = data
        }
        this.dataControlaTuImLoadingSubject.next(false);

      },
      error: (e) => {
        console.log(e);
        this.dataControlaTuImLoadingSubject.next(false);
      },
    })
  }


  getDataReminders() {

    let myuuid = CommonUtils.generateUuid();

    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_REMINDERS + "/" + myuuid);
  }

  private dataInicioGanadorLoadingSubject = new BehaviorSubject<boolean>(true);
  dataInicioGanadorLoading$ = this.dataInicioGanadorLoadingSubject.asObservable();

  getDataWinningStart() {
    this.dataInicioGanadorLoadingSubject.next(true);
    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_WINNING_START + "/" + myuuid, {
      // headers: header,
      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;

        if (response.status == 200) {
          this.dataInicioGanador = data
          this.dataInicioGanadorAll = data
          this.applyFilters(CardTypes.WINNINGSTART);
        }
        this.dataInicioGanadorLoadingSubject.next(false);
      },
      error: (e) => {
        console.log(e);
        this.dataInicioGanadorLoadingSubject.next(false);
      },
    })

  }

  private dataFenixLoadingSubject = new BehaviorSubject<boolean>(true);
  public dataFenixLoading$ = this.dataFenixLoadingSubject.asObservable();

  getDataNoFirstOrder() {
    this.dataFenixLoadingSubject.next(true);

    let myuuid = CommonUtils.generateUuid();

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_CARD_PHOENIX + "/" + myuuid, {
      // headers: header,
      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;

        if (response.status == 200) {
          this.dataFenix = data
          this.dataFenixAll = data
          this.applyFilters(CardTypes.PHOENIX);
        }
        this.dataFenixLoadingSubject.next(false);
      },
      error: (e) => {
        console.log(e);
        this.dataFenixLoadingSubject.next(false);
      },
    })

  }

  removeRemider(code: any) {
    /*
    this.dataReminders.array.forEach((item:any,index:any) => {

      if(this.dataReminders[index].code=code){
        this.dataReminders[index].wasContacted=true;
      }
      
    });*/
    this.dataReminders = this.dataReminders.filter((item: any) => {
      return item.code != code
    })
  }


  /**
   * @deprecated usar en su lugar getHomeCampaign()
   * @returns 
   */
  getCampaignYear() {
    const localStorageData = LocalStorageService.GetLocalStorage(StorageKeys.HOME_DATA);

    if (!localStorageData) {
      console.error('No se encontraron datos en el almacenamiento local.');
      return '';
    }

    const dataHome = JSON.parse(localStorageData) || { saludo: { campaign: "" } };
    const campaign = dataHome.saludo.campaign;
    return campaign.split("_")[1];
  }

  /**
   * @deprecated usar en su lugar getHomeCampaign()
   * @returns 
   */
  getCampaign() {
    const localStorageData = LocalStorageService.GetLocalStorage(StorageKeys.HOME_DATA);

    if (!localStorageData) {
      console.error('No se encontraron datos en el almacenamiento local.');
      return '';
    }

    const dataHome = JSON.parse(localStorageData) || { saludo: { campaign: "" } };
    const campaign = dataHome.saludo.campaign;
    return campaign.split("_")[0].toLowerCase().replace('c0', '').replace('c', '');
  }

  getCatalogLink(countryCode: string, year: string, campaign: string, consultantCode: string) {

    try {
      let link = this.appConfig.getConfig().linkCatalogo[countryCode.toUpperCase()];
      return link
        .replace("{country-code}", countryCode)
        .replace("{year}", year)
        .replace("{campaign}", campaign)
        .replace("{consultant-code}", consultantCode);
    } catch (error) {
      console.log('Revisa la configuracion de LinkCatalogo');
      console.log(error);
    }
  }

  getImageProductLink(countryCode: string, year: string, campaign: string, productCode: string, format: string = "jpg") {

    try {
      let link = this.appConfig.getConfig().linkImagenProducto[countryCode.toUpperCase()];

      return link
        .replace("{year}", year)
        .replace("{campaign}", campaign)
        .replace("{product-code}", productCode)
        .replace("{format}", format);
    } catch (error) {
      console.log('Revisa la configuracion de linkImagenProducto');
      console.log(error);
    }
  }

  getDays(strDebtEnd: string) {

    const today = dayjs().startOf('day');
    const dateDebtEnd = dayjs(strDebtEnd).startOf('day');
    let diff = dateDebtEnd.diff(today, 'days')
    let mensaje = ""

    if (diff < 0) {
      mensaje = "Venció hace " + Math.abs(diff) + " días"
    }

    if (diff == -1) {
      mensaje = "Venció ayer"
    }

    if (diff == 0) {
      mensaje = "Vence hoy"
    }
    if (diff > 1) {
      mensaje = "Vence en " + diff + " días"
    }

    if (diff == 1) {
      mensaje = "Vence Mañana"
    }

    return mensaje
  }

  getName(item: any) {
    let firstName = item?.firstName?.split(' ')[0] ?? '';
    let lastName = item?.lastName?.split(' ')[0] ?? '';
    return `${(item?.knownAs?.toLowerCase() ?? firstName?.toLowerCase())} ${lastName?.toLowerCase()}`;
  }

  getFullName(item: any) {
    return `${item?.name?.toLowerCase()}`;
  }

  getDataPremiosGanamasBackEnd() {
    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_CONSULTANT_GANAMAS_CONFIG, {
      // headers: header,
      observe: "response"
    });
  }



  getMaterialsURL(type: any) {
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.MATERIALS_CONFIG + "/" + type, {}, { observe: "response" });
  }

  /*
  getDataPremiosGanamasLocalStorage(){
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.PREMIO_GANAMAS_DATA) || "{}";
    if (jsonData != "{}") {
        this.dataPremiosGanamas=JSON.parse(jsonData)
    }
  }
  */

  getWinningStartBannerBackend() {
    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERFIL_WINNING_START_BANNER, {
      observe: "response"
    })
      .subscribe({

        next: (response) => {

          let { data }: any = response.body;
          if (response.status == 200) {
            this.winningStartBanner = data;
            this.winningStartBannerComplete = true;
            if (data) {
              LocalStorageService.SetLocalStorage(StorageKeys.WINNINGSTART_BANNER, JSON.stringify(data));
            }
            this.bannerCarouseCompleteService.updateSharedVariable(BANNER_TYPES.WINNINGSTART, true);
            return data;
          }
        },

        error: (e) => {
          this.bannerCarouseCompleteService.updateSharedVariable(BANNER_TYPES.WINNINGSTART, true);
          return e;
        }
      })
  }

  getWinningStartBannerLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.WINNINGSTART_BANNER) || "{}";

    if (jsonData != "{}") {
      this.winningStartBanner = JSON.parse(jsonData)
      this.bannerCarouseCompleteService.updateSharedVariable(BANNER_TYPES.WINNINGSTART, true);
      return this.winningStartBanner
    } else {
      return jsonData
    }
  }

  async getCarouselBannerBackend(): Promise<void> {

    try {
      let requestData = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.CAROUSEL_BANNER);
      let response: any = await firstValueFrom(requestData);
      let data: any = response.data;
      this.carouselBanner = data.banners;
      this.carouselOrdersTracker = data.ordersTracker;
      this.carouselWinningStartBanner = data.winningStartBanner;
      this.BannerCarouselComplete = true;
      if (data) {
        LocalStorageService.SetLocalStorageWithExpire(StorageKeys.CAROUSEL_BANNER, JSON.stringify(data), LocalStorageService.FIVE_MINUTES_IN_MS);
      }
      this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.BANNER, true);
      this.bannerCarouseCompleteService.updateSharedVariable(BANNER_TYPES.BANNER, true);
    } catch (error) {
      console.error('Error fetching carousel banner from backend:', error);
      this.carouselBanner = []
      this.carouselOrdersTracker = []
      this.carouselWinningStartBanner = {};

      this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.BANNER, true);
      this.bannerCarouseCompleteService.updateSharedVariable(BANNER_TYPES.BANNER, true);
    }
  }

  getCarouselBannerLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorageWithExpire(StorageKeys.CAROUSEL_BANNER) || "{}";

    if (jsonData != "{}") {
      const data = JSON.parse(jsonData);
      this.carouselBanner = data.banners;
      this.carouselOrdersTracker = data.ordersTracker;
      this.carouselWinningStartBanner = data.winningStartBanner;
      this.BannerCarouselComplete = true;
      this.bannerCarouseCompleteService.updateSharedVariable(BANNER_TYPES.BANNER, true);
      return this.carouselBanner
    } else {
      return jsonData
    }
  }

  async getCarouselBannerLocalStorageOrBackend(): Promise<void> {
    let jsonData = LocalStorageService.GetLocalStorageWithExpire(StorageKeys.CAROUSEL_BANNER) || "{}";
    if (jsonData === "{}") {
      console.log('getCarouselBannerLocalStorageOrBackend 1');
      await this.getCarouselBannerBackend();
    } else {
      console.log('getCarouselBannerLocalStorageOrBackend 2');
      this.getCarouselBannerLocalStorage();
    }
  }


  getDataInicioGanadorProductBackEnd() {

    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_WINNINT_START_PRODUCT_LIST, {
      // headers: header,
      observe: "response"
    }).subscribe({
      next: (response) => {

        let { data }: any = response.body;
        if (response.status == 200) {
          this.dataWinningStartProduct = data;
          LocalStorageService.SetLocalStorage(StorageKeys.INICIO_GANADOR_DATA, JSON.stringify(data));
        } else {

        }

      },
      error: (e) => {
        this.dataWinningStartProduct = []
        console.log(e);
      },
    })

  }

  getDataInicioGanadorProductLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.INICIO_GANADOR_DATA) || "{}";
    if (jsonData != "{}") {
      this.dataWinningStartProduct = JSON.parse(jsonData)
    }
  }

  applyFilters(cardType: string) {
    this.filterBySearchTerm(cardType);
  }

  filterBySearchTerm(cardType: string) {
    switch (cardType) {
      case CardTypes.ACTIVE:
        this.repeaters = this.filterData(this.repeatersAll);
        break;
      case CardTypes.DEBTORS:
        this.debtors = this.filterData(this.debtorsAll);
        break;
      case CardTypes.REACTIVE:
        this.dataInactivas = this.filterData(this.dataInactivasAll);
        break;
      case CardTypes.FIRSTORDER:
        this.fistsOrders = this.filterData(this.fistsOrdersAll);
        break;
      case CardTypes.PHOENIX:
        this.dataFenix = this.filterData(this.dataFenixAll);
        break;
      case CardTypes.WINNINGSTART:
        this.dataInicioGanador = this.filterData(this.dataInicioGanadorAll);
        break;
      case CardTypes.RETAIN:
        this.retener = this.filterData(this.retenerAll);
        break;
      default:

        break;
    }
  }

  filterData(dataAll: any[]): any[] {
    const searchTermNorm = this.searchTerm.replace(/\s+/g, ' ').trim().toUpperCase();
    const searchTerms = searchTermNorm.split(" ");

    if (/^\d+$/.test(searchTermNorm)) {
      return dataAll.filter((item: any) =>
        item.code.toUpperCase().includes(searchTermNorm)
      );
    }
    else {
      if (searchTermNorm) {
        return dataAll.filter((item: any) => {
          return searchTerms.some(term => item.name.toUpperCase().includes(term));
        });
      }
      return dataAll;
    }
  }


  get bannerConfigList() {
    let listBanner = []
    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER).length > 0) {

      listBanner = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER)
      listBanner = listBanner.sort((a: any, b: any) => a.value - b.value);

      return listBanner
    }
    return []
  }

  get fillBannerList(): { key: string }[] {

    //let key = false;
    let arrayFiltered: { key: string }[] = [];
    //let arrayFiltered:  = [];
    for (let item of this.bannerConfigList) {
      //if (key) break;
      let result = this.showCardsByItem(item);
      //console.log(`CAROUSEL ${item.key} -> ${result}`);
      if (result) {
        arrayFiltered.push(item);
        //key = true;
      }
    }

    return arrayFiltered;
  }

  showCardsByItem(item: any) {
    switch (item.key) {
      case BannerTypes.BANNER_KEY_ELIGE_CRECER:
        return this.showEligeCrecer(item);
      case BannerTypes.BANNER_KEY_INCORPORA_Y_GANA:
        return this.showIncorporateWin;
      case BannerTypes.BANNER_KEY_CRECE_CON_YANBAL:
        return this.showYanbalGrown;
      case BannerTypes.BANNER_KEY_INICIO_GANANDOR:
        return this.showWinningStart;
    }
    return false;
  }

  get showIncorporateWin() {

    try {

      return (parseInt(this.profileService.userDataStorage.rank) < 70
        && this.profileService.userData.hasDaughters);

    } catch (error) {
      return false;
    }
  }

  get showWinningStart() {
    try {
      return this.winningStartBanner !== null;
    } catch (error) {
      return false;
    }
    return false;
  }

  get showYanbalGrown() {
    try {
      const rank = parseInt(this.profileService.userDataStorage.rank);
      return rank >= 10 && rank < 70;

    } catch (error) {
      return false;
    }
  }

  get showGanamas() {
    try {
      const rank = parseInt(this.profileService.userDataStorage.rank);
      return rank <= 30;

    } catch (error) {
      return false;
    }
  }

  showEligeCrecer(item: any) {
    return item.valueBoolean
  }

  async updateDebtDueCalendar(debts: DeudaConsultoraResponse[]) {
    if (debts && this.currentcampaign?.calendar) {
      for (let debt of debts) {
        if (debt.debtEnd) {
          const debtDate = new Date(debt.debtEnd);
          const debtDay = debtDate.getFullYear() + '-' + (debtDate.getMonth() + 1) + '-' + debtDate.getDate();

          const match = this.currentcampaign?.calendar.find(item => {
            if (item.date) {
              const calDate = new Date(item.date);
              const calDay = calDate.getFullYear() + '-' + (calDate.getMonth() + 1) + '-' + calDate.getDate();
              return debtDay === calDay;
            }
            return false;
          });

          if (match) {
            match.debtDue = true;
          }
        }
      }
      LocalStorageService.SetLocalStorage(StorageKeys.GP_CURRENT_CAMPAIGN, JSON.stringify(this.currentcampaign));
    }
  }

  async getMaterialCampannaBackend() {
    try {
      let requestDataMaterials = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.MATERIAL_CAMPANNA);
      if (requestDataMaterials) {
        let dataParameters: any = await firstValueFrom(requestDataMaterials);
        LocalStorageService.SetLocalStorage(StorageKeys.MATERIAL_CAMPANNA, JSON.stringify(dataParameters.data));
        this.dataMaterials = dataParameters.data;
        this.dataMaterialSubject.next(this.dataMaterials);
      }
    } catch (error) {
      console.error('Error fetching parameters from backend:', error);
    }
  }

  async getMaterialCampannaLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.MATERIAL_CAMPANNA) || "{}";

    if (jsonData != "{}") {
      this.dataMaterials = JSON.parse(jsonData);
      this.dataMaterialSubject.next(this.dataMaterials);
      return this.dataMaterials;
    } else {
      return jsonData
    }
  }

  async getMaterialCampannaFromLocalStorageOrBackend() {

    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.MATERIAL_CAMPANNA) || "{}";
    if (jsonData === "{}") {
      await this.getMaterialCampannaBackend();
    } else {
      this.getMaterialCampannaLocalStorage();
    }
  }

  downloadImage(imageUrl: string) {
    const encodedUrl = encodeURIComponent(imageUrl);
    return this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.REPORT_DOWNLOAD_IMAGE + `?url=${encodedUrl}`, {
      observe: 'response',
      responseType: 'blob'
    });
  }

  async getMessagesCampannaFromLocalStorageOrBackend(): Promise<void> {

    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.MENSAJES_CAMPANNA) || "[]";
    if (jsonData === "[]") {

      let requestDataMessages = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.MENSAJES_CAMPANNA);
      if (requestDataMessages) {
        let dataParameters: any = await firstValueFrom(requestDataMessages);
        LocalStorageService.SetLocalStorage(StorageKeys.MENSAJES_CAMPANNA, JSON.stringify(dataParameters.data));
        this.dataMessages = dataParameters.data;
        this.dataMessagesSubject.next(this.dataMessages);
      }
    } else {
      this.getMensajesCampannaLocalStorage();
    }
  }


  /*
    async getMensajesCampannaBackend(): Promise<void> {
        try {
            let requestDataMessages = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.MENSAJES_CAMPANNA);
            if (requestDataMessages) {
                let dataParameters: any = await firstValueFrom(requestDataMessages);
                LocalStorageService.SetLocalStorage(StorageKeys.MENSAJES_CAMPANNA, JSON.stringify(dataParameters.data));
                this.dataMessages = dataParameters.data;
                this.dataMessagesSubject.next(this.dataMessages);
            }
        } catch (error) {
            console.error('Error fetching parameters from backend:', error);
        }
    }
    */


  getMensajesCampannaLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.MENSAJES_CAMPANNA) || "[]";

    if (jsonData != "[]") {
      this.dataMessages = JSON.parse(jsonData);
      this.dataMessagesSubject.next(this.dataMessages);
      return this.dataMessages;
    } else {
      return jsonData
    }
  }




}
