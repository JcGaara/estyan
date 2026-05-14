import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HomeService } from '../../../../modules/home/home.service';
import { DecimalPipe } from '@angular/common';

import { AuthService } from 'src/app/modules/auth/auth.service'; 
import { TranslateService } from '@ngx-translate/core';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { Router } from '@angular/router';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';

@Component({
    selector: 'app-repitentes',
    templateUrl: './repitentes.component.html',
    styleUrls: ['./repitentes.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class RepitentesComponent {
  @Input() data: any[] = [];
  @Input() isLoading: boolean | null = false;

  constructor(
    public HomeService: HomeService,
    private decimalPipe: DecimalPipe,
    public authService: AuthService, 
    public _dataLayerService:DataLayerService, 
    public translateService:TranslateService,
    public personalGroupService: GrupoPersonalService,
    private router: Router,
    public deniedNavigationUserService: DeniedNavigationUserService
  ) {

  }

  getMessage(messageObj: any) {
    const { /*applyEarningLevelPlusQualifying,*/ earningLevelPlusQualifying, pv, threshold, currencySymbol, percentThreshold } = messageObj;
    let message = ""

    const ganaMasRounded = Math.round(threshold ?? 0);
    const pvRounded = Math.round(pv ?? 0);
    const umRounded = Math.round(ganaMasRounded * (1 - percentThreshold));

    let diff = (threshold ?? 0) - (pv ?? 0);
    let diffFormat = `${this.getValidateCurrentSymbol(currencySymbol)} ${this.decimalPipe.transform(diff, '1.0-0',this.authService.getLocaleID())}`;
    if (pvRounded >= umRounded) {
      message = `Motivar al nivel ${earningLevelPlusQualifying} del Ganamás, le falta ${diffFormat}`;
    } else {
      message = `Le falta ${diffFormat} para el nivel ${earningLevelPlusQualifying} de Ganamás`;
    }

    return message
  }

  sendEventContactarWhatsApp($event:Event, item: any){
    $event.preventDefault();

    //!Importante , Iniciamos la llamada para traer los Mensajes x Servicio
    this.HomeService.getMessagesCampannaFromLocalStorageOrBackend().then(
      response =>{
        this.getWhatsAppMessage(item);
      }
    );

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.ACTIVE,1).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    //this.getWhatsAppMessage(item);
  }

  sendEventContactarCopy($event:Event, item: any){
    $event.preventDefault();

    //!Importante , Iniciamos la llamada para traer los Mensajes x Servicio
    this.HomeService.getMessagesCampannaFromLocalStorageOrBackend().then(
      response =>{
        this.getCopyMessage(item);
      }
    );

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.ACTIVE,3).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    //this.getCopyMessage(item);
  }



  sendEventShare($event:Event, item: any){
    $event.preventDefault();

    //!Importante , Iniciamos la llamada para traer los Mensajes x Servicio
    this.HomeService.getMessagesCampannaFromLocalStorageOrBackend().then(
      response =>{
        this.getShareMessage(item);
      }
    );

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.ACTIVE,1).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    //this.getShareMessage(item);
  }

  sendEventContactarCall($event:Event, item: any){
    $event.preventDefault();

    if (this.authService.isStaff()){
      return;
    }

    /****** Validacion Nro Telefonico *****/
    item.phone = CommonUtils.validateNroPhone(item.phone,this.authService.getCountryCode());
    /**************************************/

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_call", "Contactar_Call"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_ACTIVAS
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.ACTIVE,2).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    this.getCall(item);
  }

  sendEventVolverContactar($event:Event, item: any){
    $event.preventDefault();

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = false;
  }

  getWhatsAppMessage(item: any) {
    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    let params = {
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      knownAs: favoriteName,
      currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
      pv:    this.decimalPipe.transform(item.message.pv, '1.2-2',this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifyingCurrent,
      nextLevel: item.message.earningLevelPlusQualifying,
      premios: '',
      aditional: this.decimalPipe.transform((item.message.threshold - item.message.pv), '1.2-2',this.authService.getLocaleID()),
      linkCatalogo:''
    }

    let hasProducts = false;
    let LBL_KEY = '';
    if(item.message.products !== '' && item.message.products?.split(',').length > 0){
      params.premios = item.message.products.split(',')
                        .map((x:any) => `🔶${x.trim()}`)
                        .join('\r\n ');
      hasProducts = true;
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);

    if (item.message.earningLevelPlusQualifying==null) {
      //Si ya no tiene mas niveles
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_2;
       LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.earningLevelPlusQualifying==0) {
      //Si es nivel cero o especial
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_3;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_3;     
    } else if (item.message.earningLevelPlusQualifying!=null) {
      //Si tiene mas niveles
      if(hasProducts){
        //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_1;
        LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_1;
      }else{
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


    let url = StorageKeys.getWhatAppLink(item.phone, text);
    let link = document.createElement('a');
    CommonUtils.handleClickRedirect(link, url);
    window.URL.revokeObjectURL(url);
    link.remove();

  }

  getCopyMessage(item: any) {
    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    let params = {
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      knownAs: favoriteName,
      currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
      pv:    this.decimalPipe.transform(item.message.pv, '1.2-2',this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifyingCurrent,
      nextLevel: item.message.earningLevelPlusQualifying,
      premios: '',
      aditional: this.decimalPipe.transform((item.message.threshold - item.message.pv), '1.2-2',this.authService.getLocaleID()),
      linkCatalogo:''
    }

    let hasProducts = false;
    let LBL_KEY = '';
    if(item.message.products !== '' && item.message.products?.split(',').length > 0){
      params.premios = item.message.products.split(',')
                        .map((x:any) => `🔶${x.trim()}`)
                        .join('\r\n ');
      hasProducts = true;
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);

    if (item.message.earningLevelPlusQualifying==null) {
      //Si ya no tiene mas niveles
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_2;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.earningLevelPlusQualifying==0) {
      //Si es nivel cero o especial
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_3;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_3;   
    } else if (item.message.earningLevelPlusQualifying!=null) {
      //Si tiene mas niveles
      if(hasProducts){
        //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_1;
        LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_1;
      }else{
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


    CommonUtils.handleClickCopy(text);

  }

  getShareMessage(item: any) {
    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.name.split(" ")[0];
    }

    let params = {
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      knownAs: favoriteName,
      currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
      pv:    this.decimalPipe.transform(item.message.pv, '1.2-2',this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifyingCurrent,
      nextLevel: item.message.earningLevelPlusQualifying,
      premios: '',
      aditional: this.decimalPipe.transform((item.message.threshold - item.message.pv), '1.2-2',this.authService.getLocaleID()),
      linkCatalogo:''
    }

    let hasProducts = false;
    let LBL_KEY = '';
    if(item.message.products !== '' && item.message.products?.split(',').length > 0){
      params.premios = item.message.products.split(',')
                        .map((x:any) => `🔶${x.trim()}`)
                        .join('\r\n ');
      hasProducts = true;
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);

    if (item.message.earningLevelPlusQualifying==null) {
      //Si ya no tiene mas niveles
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_2;
      LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.earningLevelPlusQualifying==0) {
      //Si es nivel cero o especial
      //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_3;
       LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_3;   
    } else if (item.message.earningLevelPlusQualifying!=null) {
      //Si tiene mas niveles
      if(hasProducts){
        //LBL_KEY = StorageKeys.REPEATING_WHATSAPP_TEXT_I18N_KEY_1;
        LBL_KEY = StorageKeys.REPITENTES_WHATSAPP_TEXT_KEY_1;
      }else{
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

  getCall(item: any) {

    /*let favoriteName="";
    favoriteName = item.knownAs;

    if(! item.knownAs?.trim()){
      favoriteName= item.name.split(" ")[0];
    }*/
      
    let url = "tel:" + item.phone;

    if(url){
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }

  DetalleConsultora($event: Event, item: any) {

    $event.preventDefault();
    $event.stopPropagation();

    if( !this.authService.isStaff()  && this.authService.getUserCode()==item.code){
      return
    }

    let targetElement: HTMLElement = ($event.target as HTMLInputElement)

    if (!targetElement.classList.contains("warning") && !targetElement.classList.contains("warning-icon") && !targetElement.classList.contains("tooltip-arrow") && !targetElement.classList.contains("name")) {
      
      this.personalGroupService.codeSelected = item.code;
      this.deniedNavigationUserService.updateRoleNavigationConfig('inicio', 'activas/detalle/' + encodeURIComponent(item.codeIdentifier));
      this.router.navigate(['inicio','activas','detalle', item.codeIdentifier]);
    }
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  getParameterTextWhatsApp(keyParametro:string){

    const pantillaWsp = this.HomeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.REPITENTES_WHATSAPP
    && x.codigoParametro==keyParametro)?.contenido;

    return pantillaWsp;
  }

  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

  trackByFn(index: number, item: any): any {
    return item.code;
  }

}
