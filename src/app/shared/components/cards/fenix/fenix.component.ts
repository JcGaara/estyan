
import { HomeService } from '../../../../modules/home/home.service';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { AuthService } from 'src/app/modules/auth/auth.service'; 
import { TranslateService } from '@ngx-translate/core';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { Router } from '@angular/router';
import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Component({
    selector: 'app-fenix',
    templateUrl: './fenix.component.html',
    styleUrls: ['./fenix.component.scss'],
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FenixComponent {
  @Input() data: any[] = [];
  @Input() isLoading: boolean | null = false;
  mostrar:any = false
  constructor(public HomeService : HomeService,
    public authService: AuthService, 
    public _dataLayerService:DataLayerService, 
    public translateService:TranslateService,
    private router: Router,){

  }

  changeIcono(){
    this.mostrar = true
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
    , ConstantesDataLayer.CONTENT_PAGE_FENIX
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.PHOENIX,1).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    //this.getShareMessage(item);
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

    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_FENIX
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.PHOENIX,1).subscribe({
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
        this.getCopyAppMessage(item);
      }
    );

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir"
    , item.phone, item.name
    , ConstantesDataLayer.CONTENT_PAGE_FENIX
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.PHOENIX,3).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    //this.getCopyAppMessage(item);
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
    , ConstantesDataLayer.CONTENT_PAGE_FENIX
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.PHOENIX,2).subscribe({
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

    if(! item.knownAs?.trim()){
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

    let text = this.getParameterTextWhatsApp(StorageKeys.FENIX_WHATSAPP_TEXT_KEY_0);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });

      let url = StorageKeys.getWhatAppLink(item.phone, text);
      if(url){
        let link = document.createElement('a');
        CommonUtils.handleClickRedirect(link, url);
        window.URL.revokeObjectURL(url);
        link.remove();
      }

  }

  getCopyAppMessage(item: any) {

    let favoriteName="";
    favoriteName = item.knownAs;

    if(! item.knownAs?.trim()){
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

    let text = this.getParameterTextWhatsApp(StorageKeys.FENIX_WHATSAPP_TEXT_KEY_0);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });
    
    CommonUtils.handleClickCopy(text);

  }


  getShareMessage(item: any) {

    let favoriteName="";
    favoriteName = item.knownAs;

    if(!item.knownAs?.trim()){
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

    let text = this.getParameterTextWhatsApp(StorageKeys.FENIX_WHATSAPP_TEXT_KEY_0);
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

    if(!item.knownAs?.trim()){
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
    
    this.router.navigate(['inicio',this.getPathPhoenix,'detalle',item.codeIdentifier]);
  }

  get getPathPhoenix(){
    let pathPhoenix:string="incorporable"
    if(this.authService.getCountryCode().toUpperCase()=="EC"){
     pathPhoenix="fenix"
    }

    return pathPhoenix
  }

  get getLastOrderCampaing(){
    return "C4S1"
  }

  get getLastOrderYear(){
    return "2022"
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  getParameterTextWhatsApp(keyParametro:string){

    const pantillaWsp = this.HomeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.FENIX_WHATSAPP
    && x.codigoParametro==keyParametro)?.contenido;

    return pantillaWsp;
  }

  trackByFn(index: number, item: any): any {
    return item.code;
  }

}
