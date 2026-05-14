import { Component, HostListener } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { Subject, Subscription, firstValueFrom, takeUntil } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { BackService } from 'src/app/shared/services/back.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { FenixDetalleService } from '../../services/fenix-detalle.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { IBreadCrumd } from 'src/app/shared/models/ui';
import { DetalleService } from 'src/app/shared/services/detalle.service';

@Component({
  selector: 'app-fenix-detalle-consultoras',
  templateUrl: './fenix-detalle-consultoras.component.html',
  styleUrls: ['./fenix-detalle-consultoras.component.scss'],
  standalone: false
})
export class FenixDetalleConsultorasComponent {
  isStickyActive = false
  code: any = 0
  from: any = ""
  cardName: any = ""

  content_name: string = "";
  content_page: string = "";
  content_page_with_name: string = "";

  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();

  previousUrl: IBreadCrumd = {} as IBreadCrumd;
  bread: IBreadCrumd[] = [];

  constructor(
    public dataLayerService: DataLayerService,
    public translateService: TranslateService,
    public lastUpdateService: LastUpdateService,
    private router: Router,
    public backService: BackService,
    private activatedRoute: ActivatedRoute,
    public profileService: ProfileService,
    public authService: AuthService,
    public detalleFenixService: FenixDetalleService,
    public personalGroupService: GrupoPersonalService,
    public appConfig: AppConfig,
    public detalleService: DetalleService,
  ) {
    this.backService.showBack = true;
    this.previousUrl = this.getPreviousUrl;
    this.bread = [{ ...this.previousUrl }, { label: "Detalle", url: "", pos: 0 }];
  }

  async ngOnInit() {
    this.detalleFenixService.resetDetail();
    this.activatedRoute.paramMap.subscribe(async (parametros: ParamMap) => {
      this.code = parametros.get("code");
      this.cardName = "fenix"
      this.from = "cards"
      if (this.code == '' || this.code == null) {
        this.router.navigate(['inicio'])
      }

      this.activatedRoute.data.subscribe((data: any) => {

        this.from = data.from
        if ('cardName' in data) {
          this.cardName = data.cardName
        }

        this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {
          let jsonData = await this.detalleFenixService.getDataFromLocalStorage(this.code);
          if (res.lastUpdateChange || jsonData == "{}") {
            await this.detalleFenixService.getDetailFromBackend(this.code)
          }
          this.initDataLayer();
        });

      });

    });
  }

  ngOnDestroy() {
    this.detalleFenixService.resetDetail();
    this.lastUpdateSubscription?.unsubscribe();
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  private initDataLayer() {
    const tmp_from = this.cardName ? this.cardName : this.from;
    this.dataLayerService.logEventPageDetalle(tmp_from, "content_view", this.detalleFenixService.detail.name, this.detalleFenixService.detail.name, this.detalleFenixService.detail.titleCode, this.code, '' + this.detalleFenixService.detail?.pv, '' + this.detalleFenixService.detail?.totalDebt);
    this.content_name = this.dataLayerService.getContentNamePageDetalle(tmp_from, this.detalleFenixService.detail.name);
    this.content_page = this.dataLayerService.getContentPagePageDetalle(tmp_from);
    this.content_page_with_name = this.dataLayerService.getContentPagePageDetalleWithName(tmp_from, this.detalleFenixService.detail.name);
  }

  //#region BOTONES
  btnBack() {
    this.backService.back();
    // this.router.navigateByUrl(this.previousUrl.url);
  }

  sendEventContactarWhatsAppSponsor($event: Event) {
    $event.preventDefault();
    if (this.authService.isStaff()) {
      return;
    }

    this.dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp", this.detalleFenixService.detail.sponsorMobile, this.detalleFenixService.detail.sponsorName, this.content_page, this.detalleFenixService.detail.code);
    let params = {
      name: this.detalleFenixService.detail.name,
    }

    this.translateService.get(StorageKeys.GP_RECOMENDANTE_WHATSAPP_TEXT_I18N_KEY, params).subscribe((res: string) => {

      let url = StorageKeys.getWhatAppLink(this.detalleFenixService.detail.mobile, res);
      if (url) {
        let link = document.createElement('a');
        CommonUtils.handleClickRedirect(link, url);
        window.URL.revokeObjectURL(url);
        link.remove();
      }
    });
  }
  //#region

  //#region LOGICA
  get getPreviousUrl(): IBreadCrumd {
    const auxUrl = this.router.url.split('/').filter(s => s).slice(0, -2).join('/');
    let auxLabel = auxUrl.split('/').reverse()[0].replaceAll("-", " ");
    return { label: auxLabel, url: auxUrl, pos: 1 }
  }
  //#endregion

  //#region FUNCIONES
  fnCreateLink(url: string) {
    if (url) {
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }
  //#region

  @HostListener('window:scroll')
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {

      const triggerPosition = scrollTrigger.getBoundingClientRect().top;


      if (window.scrollY > triggerPosition) {

        this.isStickyActive = true;

      } else {

        this.isStickyActive = false;
      }
    }
  }

  get Birthday() {
    let birthday = this.detalleFenixService.detail.birthday;

    let dateBirthday = dayjs(birthday, 'YYYY-MM-DD');
    let numberMonth = dateBirthday.format('M');
    let day = dateBirthday.format('D');

    let result = ''
    this.translateService.get('month.' + numberMonth, {}).subscribe((e) => {

      let params = {
        day: day,
        month: e
      }

      this.translateService.get('home.bubbles.datosPersonales.dateBirthday', params).subscribe((m) => {
        result = m;
      });

    });
    return result;
  }

  get codeCNS() {
    return this.detalleFenixService.detail.code;
  }

  get sponsorName() {
    return this.detalleFenixService.detail.sponsorName
  }

  get sponsorCode() {
    return this.detalleFenixService.detail.sponsorCode
  }

  get address() {
    return this.detalleFenixService.detail.address
  }

  async getWhatsAppMessage() {
    if (this.authService.getUserCode() == this.detalleFenixService.detail.sponsorCode) {
      return;
    }

    if (this.authService.isStaff()) {
      return;
    }

    let whatAppText = ""
    let params = {
      name: this.detalleFenixService.detail.sponsorName
    }
    let requestDataPost = this.translateService.get('home.bubbles.datosPersonales.whatsAppText', params);
    let post: any = await firstValueFrom(requestDataPost);

    whatAppText += post;

    if (navigator.share) {
      try {
        navigator.share({
          title: 'Compartir',
          text: whatAppText
        });

      } catch (error) {
        console.error('Error al compartir:', error);
      }
    } else {
      alert('La funcionalidad de compartir no está soportada en este navegador.');
    }


    /*
    let url = StorageKeys.getWhatAppLink(this.detalleFenixService.detail.sponsorMobile, whatAppText);

    if(url){
      let link = document.createElement('a');
      link.href = url;
      link.target = "_blank";
      link.click();
      window.URL.revokeObjectURL(url);
      link.remove();
    }*/
  }

  open() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.from, this.cardName, this.detalleFenixService.getName())
    this.dataLayerService.logEventBubble("event_click_desplegable", "Datos_personales", contentPage, this.code, this.detalleFenixService.getName())
  }

  openGoogleMap($event: Event) {
    $event.preventDefault();

    let contentPage: any = this.dataLayerService.logEventBubbleContentPage("cards", "fenix", this.detalleFenixService.getName())
    this.dataLayerService.logEventSeeMap(
      "event_click_ver_mapa",
      "Ver_Mapa",
      contentPage,
      this.code,
      this.detalleFenixService.getName(),
    );

    let address = this.detalleFenixService.detail.address;
    let lat = this.detalleFenixService.detail.latitude;
    let lon = this.detalleFenixService.detail.longitude;

    if (address != null || address != undefined)
      address = address.replaceAll(' ', '+');

    let latlon = lat + "%2C" + lon;

    if ((navigator.platform.indexOf("iPhone") != -1)
      || (navigator.platform.indexOf("iPod") != -1)
      || (navigator.platform.indexOf("iPad") != -1)) {
      if ((lat == null && lon == null) || (lat == 0 && lon == 0))
        window.open("maps://www.google.com/maps/search/?api=1&query=" + address);
      else
        window.open("maps://www.google.com/maps/search/?api=1&query=" + latlon);
    }
    else {
      if ((lat == null && lon == null) || (lat == 0 && lon == 0))
        window.open("https://www.google.com/maps/search/?api=1&query=" + address);
      else
        window.open("https://www.google.com/maps/search/?api=1&query=" + latlon);
    }
  }
}
