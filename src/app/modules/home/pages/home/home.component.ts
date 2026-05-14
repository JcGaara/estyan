import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { HomeResponseDto } from 'src/app/shared/models/home-response-dto';
import { BackService } from 'src/app/shared/services/back.service';
import { HiddeLoaderService } from 'src/app/shared/services/hidde-loader-banner';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ScrollChunksCompleteervice } from 'src/app/shared/services/scroll-chunks-complete.service';
import { ScrollChunksHomeService } from 'src/app/shared/services/scroll-chunks-home.service';
import { HOME_APPLICATION_SCROLL, StorageKeys } from 'src/app/shared/utils/Constantes';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { GeneralService } from 'src/app/shared/services/general.service';
import { HomeService } from '../../home.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { SignalNotificationService } from "../../../auth/signal-notification.service";



@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: false
})


export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('bannerRef') bannerRef!: ElementRef;
  @ViewChild('awardsRef') awardsRef!: ElementRef;
  @ViewChild('campaignRef') campaignRef!: ElementRef;
  @ViewChild('remindersRef') remindersRef!: ElementRef;

  public IS_BANNER_SHOW = false;
  public IS_CAMPAIGN_SHOW = false;
  public IS_AWARDS_SHOW = false;
  public IS_REMINDERS_SHOW = false;

  public userName = "";
  public campaign = "";
  public week = ""
  public inactives: number = 0;
  public debtors: number = 0;
  public debtorsExpireTodayQty = 0;
  public debtorsExpireWeekQty = 0;
  public debtorsExpireCampaignQty = 0;
  public debtorsExpiredCampaignQty = 0;
  public winningStartQty = 0;
  public phoenixQty = 0;
  public firstorder: number = 0;
  public repeating: number = 0;
  public active: number = 0;
  public inactiveRetainQty: number = 0
  public celebrationQty: number = 0;
  public isLoadedHomeRequest: boolean = false;

  public scrollPosition: number = 0;
  public completeIsBanner = false;
  public completeIsAwards = false;
  public completeIsCampaign = false;
  public completeIsReminders = false;
  public completeIsQuickLinks = false;
  public completeIsHeader = false;
  public HIDDEN_LOADER: boolean = false;
  public IS_FIRST_LOADER = true;
  private lastUpdateSubscription: Subscription | undefined;
  private subscription: Subscription = new Subscription();
  private unsubscribe$ = new Subject<void>();
  private profileSubscription: Subscription | undefined;

  public completeHome: boolean = false;



  constructor(
    public profileService: ProfileService,
    public homeService: HomeService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService,
    public router: Router,
    private renderer: Renderer2,
    private scrollChunksHomeService: ScrollChunksHomeService,
    private scrollChunksCompleteervice: ScrollChunksCompleteervice,
    public appConfig: AppConfig,
    public hiddeLoaderService: HiddeLoaderService,
    public generalService: GeneralService,
    public parametersService: ParametersService,
    public signalNotificationService: SignalNotificationService

  ) {

    this.HIDDEN_LOADER = this.appConfig.getConfig().is_loader_banner;


    this.hiddeLoaderService.updateValueHidden(this.HIDDEN_LOADER);

    this.campaign = "";
    this.week = "";




    this.scrollChunksCompleteervice.sharedVariable$.subscribe(({ HOME_APPLICATION_SECTION, IS_COMPLETE }) => {
      if (HOME_APPLICATION_SECTION == HOME_APPLICATION_SCROLL.BANNER) {
        this.completeIsBanner = IS_COMPLETE;
      }
      if (HOME_APPLICATION_SECTION == HOME_APPLICATION_SCROLL.AWARDS) {
        this.completeIsAwards = IS_COMPLETE;
      }
      if (HOME_APPLICATION_SECTION == HOME_APPLICATION_SCROLL.CAMPAIGN) {
        this.completeIsCampaign = IS_COMPLETE;
      }
      if (HOME_APPLICATION_SECTION == HOME_APPLICATION_SCROLL.REMINDERS) {
        this.completeIsReminders = IS_COMPLETE;
      }

      if (this.completeIsBanner && this.IS_FIRST_LOADER) {

        const rectbannerRef = this.bannerRef?.nativeElement?.querySelector('app-banner-carousel')?.getBoundingClientRect();
        if (!rectbannerRef?.height) {
          this.IS_CAMPAIGN_SHOW = true;
          this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.CAMPAIGN, true);

          this.IS_AWARDS_SHOW = true;
          this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.AWARDS, true);


          this.IS_REMINDERS_SHOW = true;
          this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS, true);
        }

      }
    })

    
  }

  get showMenuCards(): boolean {
    return this.profileService.userData.Rank >= 40;
  }

  get isUserCNS() { return (this.profileService.userData.Rank == 10 ? true : false); }

  get showGrupoPersonal() { return (this.profileService.userData.Rank >= StorageKeys.STATUS_RANKS_CEMS ? true : false); }

  onBodyScroll() {
    this.IS_FIRST_LOADER = false;
    if (!this.HIDDEN_LOADER)
      return;
    this.scrollPosition = document.documentElement.scrollTop || document.body.scrollTop; // Obtener la posición de scroll  
    const windowHeight = window.innerHeight;

    const rectbannerRef = this.bannerRef.nativeElement.getBoundingClientRect();
    const rectawardsRef = this.awardsRef.nativeElement.getBoundingClientRect();
    const rectcampaignRef = this.campaignRef.nativeElement.getBoundingClientRect();
    const remindersRef = this.remindersRef.nativeElement.getBoundingClientRect();


    if (rectbannerRef.top <= windowHeight && rectbannerRef.bottom >= 0 && !this.IS_BANNER_SHOW) {
      this.IS_BANNER_SHOW = true;
      this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.BANNER, true);
    }
    setTimeout(() => {
      if (rectawardsRef.top <= windowHeight && rectawardsRef.bottom >= 0 && !this.IS_AWARDS_SHOW) {
        this.IS_AWARDS_SHOW = true;
        this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.AWARDS, true);
      }
    }, 1000)
    setTimeout(() => {
      if (rectcampaignRef.top <= windowHeight && rectcampaignRef.bottom >= 0 && !this.IS_CAMPAIGN_SHOW) {
        this.IS_CAMPAIGN_SHOW = true;
        this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.CAMPAIGN, true);
      }
    }, 1000)

    setTimeout(() => {
      if (remindersRef.top <= windowHeight && remindersRef.bottom >= 0 && !this.IS_REMINDERS_SHOW) {
        this.IS_REMINDERS_SHOW = true;
        this.scrollChunksHomeService.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS, true);
      }
    }, 0)


  }

  ngOnDestroy(): void {

    this.homeService.clearHomeDataSubject();

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();

      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }

    if (this.profileSubscription) {
      this.profileSubscription.unsubscribe();
    }
  }



  get getUserName() {
    if (this.profileService.userData.Name) {
      this.userName = this.profileService.userData.Name;
    } else {
      const splitFullName = this.profileService.userData.GivenName;
      this.userName = splitFullName;
    }
    this.userName = `${this.userName}`?.trimEnd();
    return this.userName;
  }

  ngAfterViewInit() {
    window.removeEventListener('scroll', this.onBodyScroll.bind(this));
    window.addEventListener('scroll', this.onBodyScroll.bind(this));


    setTimeout(() => this._ngCheckInitialVisibility(), 500);
    
    (window as any).hj('identify', LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE), {
      role: this.profileService.userData.TitleCode,
      tenant: LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE),
      plan: this.profileService.userData.StatusRank
    });
  }

  async ngOnInit() {

    this.homeService.step = 0
    this.backService.showBack = false;
    this.completeIsBanner = false;
    console.log('inicializar componente banner', this.completeIsBanner);

    this.homeService.dataHome$.subscribe(dataHome => {
      if (dataHome) {
        this.fillData(dataHome);
        this.completeHome = true;
        this.completeIsHeader = true;
      } else {
        this.completeHome = false;
        this.completeIsHeader = false;
      }
    });

    this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {
      console.log('lastUpdateChange', res.lastUpdateChange);

      if (res.lastUpdateChange) {
        console.log('aqui1');
        await Promise.all([
          this.homeService.getCarouselBannerBackend(),
          this.homeService.getHomeDataBackend()
        ]);
      } else {
        console.log('aqui2');
        await Promise.all([
          this.homeService.getCarouselBannerLocalStorageOrBackend(),
          this.homeService.getHomeDataFromLocalStorageOrBackend()
        ]);
      }
    });
    this.completeIsQuickLinks = true;
  }

  private _ngCheckInitialVisibility() {

    const windowHeight = window.innerHeight;
    const elementsToCheck = [
      { ref: this.bannerRef, stateKey: 'IS_BANNER_SHOW', scrollKey: HOME_APPLICATION_SCROLL.BANNER },
      //{ ref: this.awardsRef, stateKey: 'IS_AWARDS_SHOW', scrollKey: HOME_APPLICATION_SCROLL.AWARDS },
      //{ ref: this.campaignRef, stateKey: 'IS_CAMPAIGN_SHOW', scrollKey: HOME_APPLICATION_SCROLL.CAMPAIGN },
      //{ ref: this.remindersRef, stateKey: 'IS_REMINDERS_SHOW', scrollKey: HOME_APPLICATION_SCROLL.REMINDERS },
    ];

    const rect = this.campaignRef?.nativeElement?.getBoundingClientRect();
    if (!rect)
      return;
    elementsToCheck.forEach((item) => {
      const rect = item.ref.nativeElement.getBoundingClientRect();
      if (rect.top <= windowHeight && rect.bottom >= 0) {
        eval(`this.${item.stateKey}=true`);
        setTimeout(() => {
          this.scrollChunksHomeService.updateSharedVariable(item.scrollKey, true, true);
        }, 100);
      }

    })
  }
  private fillData(data: HomeResponseDto) {
    this.campaign = data.saludo.campaign.substring(0, 3);
    this.week = data.saludo.week.replace("0", "");
    this.inactives = data.cards.inactiveReactivateQty;
    this.debtors = data.cards.debtorsExpireTodayQty;
    this.firstorder = data.cards.firstOrdersQty;
    this.active = data.cards.activeQty;
    this.debtorsExpireTodayQty = data.cards.debtorsExpireTodayQty;
    this.debtorsExpireWeekQty = data.cards.debtorsExpireWeekQty;
    this.phoenixQty = data.cards.phoenixQty;
    this.winningStartQty = data.cards.winningStartQty;
    this.debtorsExpireCampaignQty = data.cards.debtorsExpireCampaignQty;
    this.inactiveRetainQty = data.cards.inactiveRetainQty;
    this.debtorsExpiredCampaignQty = data.cards.debtorsExpiredCampaignQty | 0;
    this.celebrationQty = data.cards.celebrationQty;
    this.isLoadedHomeRequest = true;
  }

  changeValorDeuda() {
    this.homeService.step = 1
    this.homeService.stadoIn = 2
  }


  changeValorPrimeros() {
    this.homeService.step = 1
    this.homeService.stadoIn = 3
  }

  changeValorRepitentes() {
    this.homeService.step = 1
    this.homeService.stadoIn = 4
  }

  changeValor() {
    this.homeService.step = 1
    this.homeService.stadoIn = 1

  }

  isStickyActive = false;


  loadHubSpotScript() {
    const script = this.renderer.createElement('script');
    script.type = 'text/javascript';
    script.id = 'hs-script-loader';
    script.async = true;
    script.defer = true;
    script.src = '//js.hs-scripts.com/22690059.js';
    this.renderer.appendChild(document.head, script);
  }

  get alertaFinCampanaDias() {
    const alertaDias = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_ALERTA_FIN_CAMPANA &&
      x.key == StorageKeys.PARAMETER_CONF_ALERTA_FIN_CAMPANA_DIAS);
    if (alertaDias.length > 0)
      return alertaDias[0].value;

    return 0;
  }

  get alertaFinCampanaHoras() {
    const alertaHoras = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_ALERTA_FIN_CAMPANA &&
      x.key == StorageKeys.PARAMETER_CONF_ALERTA_FIN_CAMPANA_HORAS);
    if (alertaHoras.length > 0)
      return alertaHoras[0].value;

    return 0;
  }

  @HostListener('window:scroll')
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top + window.scrollY;
      this.isStickyActive = window.scrollY > triggerPosition;
    }
  }

  /*
  @HostListener('window:load')
  onLoad() {
   
    var  scrollTrigger = this.elRef.nativeElement.querySelector(".scroll-trigger")
    this.observerNav.observe(scrollTrigger);
  }*/
}
