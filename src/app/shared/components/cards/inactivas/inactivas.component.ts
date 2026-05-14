import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HomeService } from '../../../../modules/home/home.service';

import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';
@Component({
    selector: 'app-inactivas',
    templateUrl: './inactivas.component.html',
    styleUrls: ['./inactivas.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class InactivasComponent {
  NOT_ALERT_ORDER='¡No podrá realizar su pedido¡.';
  name = 'Angular';
  mostrar:any = false
  @Input() knownAs: any;
  @Input() phone: any ;
  @Input() code: any ;
  @Input() data: any[] = [];
  @Input() isLoading: boolean | null = false;
  
  pantillaWsp : string = "";

  constructor(public HomeService:HomeService, public authService: AuthService, public _dataLayerService:DataLayerService, public translateService:TranslateService,
    public personalGroupService: GrupoPersonalService,
    private router: Router,
    public parametersService: ParametersService,
    public deniedNavigationUserService: DeniedNavigationUserService
  ){
    
  }

  getParameterTextWhatsApp(){

    this.pantillaWsp = this.HomeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.REACTIVAR_WHATSAPP
    && x.codigoParametro==StorageKeys.REACTIVAR_WHATSAPP_TEXT)?.contenido;

    return this.pantillaWsp;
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
    , ConstantesDataLayer.CONTENT_PAGE_REACTIVAR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.REACTIVE,1).subscribe({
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
/*
    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_REACTIVAR
    ,item.code);*/

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.REACTIVE,3).subscribe({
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
    , ConstantesDataLayer.CONTENT_PAGE_REACTIVAR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.REACTIVE,1).subscribe({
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
    , ConstantesDataLayer.CONTENT_PAGE_REACTIVAR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.REACTIVE,2).subscribe({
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

    let favoriteName="";
    favoriteName = item.knownAs;

    if( !item.knownAs?.trim()){
      favoriteName= item.firstName;
    }

    let params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      linkCatalogo:''
    }
    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);
    var text_whatsapp = this.getParameterTextWhatsApp();
    text_whatsapp = text_whatsapp.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });



    
    let url = StorageKeys.getWhatAppLink(item.phone, text_whatsapp);

    if(url){
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }

  getCopyMessage(item: any) {

    let favoriteName="";
    favoriteName = item.knownAs;

    if( !item.knownAs?.trim()){
      favoriteName= item.firstName;
    }

    let params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      linkCatalogo:''
    }
    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);
    var text_whatsapp = this.getParameterTextWhatsApp();
    text_whatsapp = text_whatsapp.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });    
     
      CommonUtils.handleClickCopy(text_whatsapp);
    
  }

  getShareMessage(item: any) {

    let favoriteName="";
    favoriteName = item.knownAs;

    if(! item.knownAs?.trim()){
      favoriteName= item.name.split(" ")[0];
    }

    let params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      linkCatalogo:''
    }
    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);
    var text_whatsapp = this.getParameterTextWhatsApp();
    text_whatsapp = text_whatsapp.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });

    if (navigator.share) {
      try {
         navigator.share({
          title: 'Compartir',
          text: text_whatsapp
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

     if(!this.authService.isStaff()  && this.authService.getUserCode()==item.code){
      return
     }

    let targetElement: HTMLElement = ($event.target as HTMLInputElement)

    if (!targetElement.classList.contains("warning") && !targetElement.classList.contains("warning-icon") && !targetElement.classList.contains("tooltip-arrow") && !targetElement.classList.contains("name")) {
      
      this.personalGroupService.codeSelected = item.code;
      this.deniedNavigationUserService.updateRoleNavigationConfig('inicio', 'reactivar/detalle/' + encodeURIComponent(item.codeIdentifier));
      this.router.navigate(['inicio','reactivar','detalle', item.codeIdentifier]);
    }
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  trackByFn(index: number, item: any): any {
    return item.code;
  }
}
