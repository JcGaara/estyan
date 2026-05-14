import { Component, HostListener, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CardTypes, HOME_APPLICATION_SCROLL, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { TranslateService } from '@ngx-translate/core';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { BackService } from 'src/app/shared/services/back.service';
import { ScrollChunksCompleteervice } from 'src/app/shared/services/scroll-chunks-complete.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import dayjs from 'dayjs';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { DecimalPipe } from '@angular/common';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { Router } from '@angular/router';

@Component({
    selector: 'app-celebraciones',
    templateUrl: './celebraciones.component.html',
    styleUrls: ['./celebraciones.component.scss'],
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CelebracionesComponent {
  CardTypes = CardTypes;
  isStickyActive = false;

  isLoading=true;
  isStickyCelebration=false
  public dataReminders: any = [];
  public dataRemindersPast: any = [];

  public dateNow: string = "";
  public monthDay: number = 0;


  constructor(
    public homeService: HomeService,
    public personalGroupService: GrupoPersonalService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService,
    public authService: AuthService,
    public _dataLayerService: DataLayerService,
    private scrollChunksCompleteervice: ScrollChunksCompleteervice,
    private decimalPipe: DecimalPipe,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    this.backService.showBack = true;
  }

  goToHome(){
    this.router.navigate(['/home']);
  }
  async ngOnInit() {

    this.homeService.getDataReminders().subscribe({
      next: (response) => {
        this.isLoading=false;
        this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS, true);
        let dataReminders: any = response
        this.homeService.dataReminders = dataReminders.data.filter((item: any) => {
          return item.wasContacted == false;
        });

        this.dateNow = dayjs().format("YYYY-MM-DD HH:mm:ss");
        //this.dateNow = dayjs('2025-12-01 00:00:00').format("YYYY-MM-DD HH:mm:ss");

        this.monthDay = parseInt(dayjs(this.dateNow ).format("MMDD"));

        let lista = this.homeService.dataReminders;
        console.log(lista);

        this.homeService.dataReminders.forEach((item: any) => {

          if (item.message.cardType == 7) {
            let dateBirthday = parseInt(dayjs(item.message.birthday).format("MMDD"));
            if (this.monthDay > dateBirthday) {
              this.dataRemindersPast.push({
                ...item,
                //isBirthday: this._isBirthday(item.message.birthday)
              })   
            }
            else {

                if(this.monthDay == dateBirthday){
                  //isBirthday: this._isBirthday(item.message.birthday)
                  item!.isCelebrate = true;
                }
                
              this.dataReminders.push({
                ...item,
              })
            }
          }

          if (item.message.cardType == 8) {
            let dateAscended = parseInt(dayjs(item.message.dateAscended).format("MMDD"))
            
            if (this.monthDay > dateAscended) {
              this.dataRemindersPast.push({
                ...item,
                //isBirthday: this._isBirthday(item.message.birthday)
              })
            }
            else {

                if(this.monthDay == dateAscended){
                  //isBirthday: this._isBirthday(item.message.birthday)
                  item!.isCelebrate = true;
                }

              this.dataReminders.push({
                ...item,
                //isBirthday: this._isBirthday(item.message.birthday)
              })
            }

          }
          
        });

        let listaPass = this.dataRemindersPast;
        this.dataRemindersPast = listaPass.sort((a:any,b:any)=>+new Date(b.orderDateAux) - +new Date(a.orderDateAux))
        // this.showReminders();
        this.cdr.markForCheck();
      },
      error: (e: any) => {
        this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS, true);
        console.log(e);
        this.cdr.markForCheck();
      },
    });
  }

  trackByFn(index: number, item: any): any {
    return item.code || index;
  }


  getBirth(strDate: any) {
    const currentLang = this.translate.currentLang.split('-')[0]; // Obtiene 'es'
    let date = dayjs(strDate).locale(currentLang);
    return date.format("DD") + " " + date.format("MMMM")
  }

  getCurrentTime() {
    const currentLang = this.translate.currentLang.split('-')[0]; // Obtiene 'es'
    return dayjs().locale(currentLang).format("HH:mm a");
  }


  sendEventContactarWhatsApp($event: Event, item: any) {
    $event.preventDefault();

    //!Importante , Iniciamos la llamada para traer los Mensajes x Servicio
    this.homeService.getMessagesCampannaFromLocalStorageOrBackend().then(
      response =>{
        this.getWhatsAppMessage(item);
      }
    );

    if (this.authService.isStaff()) {
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp"
      , item.phone, item.name
      , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
      , item.code);

    this.homeService.SendEventoContactConsultora(item.code, CardTypes.ACTIVE, 1).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    //this.getWhatsAppMessage(item);
  }


  getWhatsAppMessage(item: any) {
    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    let params = {
      countryCode: this.authService.getCountryCode(),
      year: this.homeService.getCampaignYear(),
      campaign: this.homeService.getCampaign(),
      cnsCode: item.code,
      knownAs: favoriteName,
      titleCode: item.status.titleCode,
      linkCatalogo: ''
    }

    let LBL_KEY = '';

    params.linkCatalogo = this.homeService.getCatalogLink(params.countryCode, params.year, params.campaign, params.cnsCode);

    if (item.message.ascended == 0) {
      //LBL_KEY = StorageKeys.CELEBRATIONS_BIRTHDAY_WHATSAPP_TEXT_I18N_KEY;
      LBL_KEY = StorageKeys.CELEBRACIONES_CUMPLEANOS_WHATSAPP_TEXT;
    }
    else {
      //LBL_KEY = StorageKeys.CELEBRATIONS_PROMOTION_WHATSAPP_TEXT_I18N_KEY;
      LBL_KEY = StorageKeys.CELEBRACIONES_PROMOCION_WHATSAPP_TEXT;
    }

    let text = this.getParameterTextWhatsApp(LBL_KEY);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });

      let url = StorageKeys.getWhatAppLink(item.phone, text);
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();


  }

  onBack() {
    this.backService.back();
  }

  public get isMobile() {
    return StorageKeys.detectMob();
  }

  sendEventShare($event: Event, item: any) {
    $event.preventDefault();

    if (this.authService.isStaff()) {
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir"
      , item.phone, item.name
      , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
      , item.code);

    this.homeService.SendEventoContactConsultora(item.code, CardTypes.ACTIVE, 1).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    this.getShareMessage(item);
  }

  getShareMessage(item: any) {
    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.name.split(" ")[0];
    }

    let params = {
      countryCode: this.authService.getCountryCode(),
      year: this.homeService.getCampaignYear(),
      campaign: this.homeService.getCampaign(),
      cnsCode: item.code,
      knownAs: favoriteName,
      currencySymbol: item.message.currencySymbol,
      pv: this.decimalPipe.transform(item.message.pv, '1.2-2', this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifyingCurrent,
      nextLevel: item.message.earningLevelPlusQualifying,
      premios: '',
      aditional: this.decimalPipe.transform((item.message.threshold - item.message.pv), '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    }

    let hasProducts = false;
    let LBL_KEY = '';
    if (item.message.products !== '' && item.message.products?.split(',').length > 0) {
      params.premios = item.message.products.split(',')
        .map((x: any) => `🔶${x.trim()}`)
        .join('\r\n ');
      hasProducts = true;
    }

    params.linkCatalogo = this.homeService.getCatalogLink(params.countryCode, params.year, params.campaign, params.cnsCode);

    if (item.message.earningLevelPlusQualifying == null) {
      //Si ya no tiene mas niveles
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_2;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.earningLevelPlusQualifying == 0) {
      //Si es nivel cero o especial
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_3;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_3;
    } else if (item.message.earningLevelPlusQualifying != null) {
      //Si tiene mas niveles
      if (hasProducts) {
        //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_1;
        LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_1;
      } else {
        //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_0;
        LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_0;
      }
    } else {
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_3;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_3;
    }

    let text = this.getParameterTextWhatsApp(LBL_KEY);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });

      if (navigator.share) {
        try {
          navigator.share({
            title: 'Compartir',
            text: text
          });

        } catch (error) {
          console.error('Error al compartir:', error);
        }
      } else {
        alert('La funcionalidad de compartir no está soportada en este navegador.');
      }
  }

  sendEventContactarCall($event: Event, item: any) {
    $event.preventDefault();

    if (this.authService.isStaff()) {
      return;
    }

    /****** Validacion Nro Telefonico *****/
    item.phone = CommonUtils.validateNroPhone(item.phone,this.authService.getCountryCode());
    /**************************************/

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_call", "Contactar_Call"
      , item.phone, item.name
      , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
      , item.code);

    this.homeService.SendEventoContactConsultora(item.code, CardTypes.ACTIVE, 2).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    this.getCall(item);
  }

  getCall(item: any) {

    /*let favoriteName="";
    favoriteName = item.knownAs;

    if(! item.knownAs?.trim()){
      favoriteName= item.name.split(" ")[0];
    }*/

    let url = "tel:" + item.phone;

    if (url) {
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }

  _isBirthday(birthday: string) {
    return dayjs(birthday).isSame(this.dateNow, 'day');
  }

    sendEventVolverContactar($event:Event, item: any){
    $event.preventDefault();

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = false;
  }
  @HostListener('window:scroll')
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      if (window.scrollY > triggerPosition) {
        this.isStickyCelebration = true;
      } else {
        this.isStickyCelebration = false;
      }
    }
  }

    getParameterTextWhatsApp(keyParametro:string){

    const pantillaWsp = this.homeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.CELEBRACIONES_WHATSAPP
    && x.codigoParametro==keyParametro)?.contenido;

    return pantillaWsp;
  }
}