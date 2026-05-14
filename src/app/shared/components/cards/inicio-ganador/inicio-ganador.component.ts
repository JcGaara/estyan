
import { HomeService } from '../../../../modules/home/home.service';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { AuthService } from 'src/app/modules/auth/auth.service'; 
import { TranslateService } from '@ngx-translate/core';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { Router } from '@angular/router';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';

@Component({
    selector: 'app-inicio-ganador',
    templateUrl: './inicio-ganador.component.html',
    styleUrls: ['./inicio-ganador.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class InicioGanadorComponent {
  @Input() data: any[] = [];
  @Input() isLoading: boolean | null = false;
  mostrar:any = false
  constructor(public HomeService : HomeService,
    public authService: AuthService, 
    public _dataLayerService:DataLayerService, 
    public translateService:TranslateService,
    public personalGroupService: GrupoPersonalService,
    private router: Router,
    public parametersService: ParametersService,
    public deniedNavigationUserService: DeniedNavigationUserService
    ){
  }

  changeIcono(){
    this.mostrar = true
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
    , ConstantesDataLayer.CONTENT_PAGE_INICIO_GANADOR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.WINNINGSTART,1).subscribe({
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
    , ConstantesDataLayer.CONTENT_PAGE_INICIO_GANADOR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.WINNINGSTART,3).subscribe({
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
    , ConstantesDataLayer.CONTENT_PAGE_INICIO_GANADOR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.WINNINGSTART,1).subscribe({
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
    , ConstantesDataLayer.CONTENT_PAGE_INICIO_GANADOR
    ,item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.WINNINGSTART,2).subscribe({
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
    const favoriteName = item.knownAs?.trim() ? item.knownAs : item.firstName;

    let N1GanaMasAmount = this.parametersService.parameters.find(x => x.key == 'N1')?.value ?? 0;
    let productThreshold = item.message.ganaMasThreshold ?? 0;

    let params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      premios:item.message.products,
      premiosAnterior:item.message?.lastProducts,
      products:'',
      linkCatalogo:'',
      currencySymbol: this.parametersService.parameters.find(x => x.key == 'CurrencySymbol')?.valueString,
      earningAmount: N1GanaMasAmount > productThreshold ? N1GanaMasAmount : productThreshold,
      level: item.message.earningLevelPlusQualifying,
      nroPedido: '',
      nroPedidoAnterior: ''
    }

    if(item.message.ganamasList !== null){
      for (let i = 0; i < item.message.ganamasList.length; i++) {
        let pointer = item.message.ganamasList[i];
        let message = ''
        let i18nKeyAward = '';
        if(pointer.biCampaignFlag==0){
          //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1;
          i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL1_WHATSAPP_TEXT;
        }else if(pointer.biCampaignFlag==1){

            const isTEC = !this.authService.isAndinoCountry();
            let aux_number_campaign_ganamas  =pointer.numberCampaignGanamas
            
            if(isTEC && aux_number_campaign_ganamas<3){
             aux_number_campaign_ganamas = 1;
            }

          if(aux_number_campaign_ganamas==1){
            //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_2;
            i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL2_WHATSAPP_TEXT;
          }else{
            //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1;
            i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL1_WHATSAPP_TEXT;
          }
        }
        
        let paramsMessage ={ 
            producto: pointer.ganaMasProducts.trim(), 
            currencySymbol: params.currencySymbol.trim(), 
            threshold: pointer.ganaMasThreshold, 
            level: pointer.ganaMasProductLevel 
        };

        
        message = this.getParameterTextWhatsApp(i18nKeyAward);
          message = message.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return paramsMessage.hasOwnProperty(key) ? (paramsMessage as { [key: string]: any })[key] : '';
        });
        
        params.products += message;
      }
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);

    //let message = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_KEY_0;
    let message = StorageKeys.INICIOGANADOR_WHATSAPP_TEXT_KEY_0;
    
    if(item.message.placedOrdersSinceFirstOrderCnt==1){
      params.nroPedido = '2do';
      params.nroPedidoAnterior = '1era';
    }else if(item.message.placedOrdersSinceFirstOrderCnt==2){
      params.nroPedido = '3er';
      params.nroPedidoAnterior = '2da';
    }
    
    let text = this.getParameterTextWhatsApp(message);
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


  getCopyMessage(item: any) {
    const favoriteName = item.knownAs?.trim() ? item.knownAs : item.firstName;

    let N1GanaMasAmount = this.parametersService.parameters.find(x => x.key == 'N1')?.value ?? 0;
    let productThreshold = item.message.ganaMasThreshold ?? 0;

    let params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      premios:item.message.products,
      premiosAnterior:item.message?.lastProducts,
      products:'',
      linkCatalogo:'',
      currencySymbol: this.parametersService.parameters.find(x => x.key == 'CurrencySymbol')?.valueString,
      earningAmount: N1GanaMasAmount > productThreshold ? N1GanaMasAmount : productThreshold,
      level: item.message.earningLevelPlusQualifying,
      nroPedido: '',
      nroPedidoAnterior: ''
    }

    if(item.message.ganamasList !== null){
      for (let i = 0; i < item.message.ganamasList.length; i++) {
        let pointer = item.message.ganamasList[i];
        let message = ''
        let i18nKeyAward = '';
        if(pointer.biCampaignFlag==0){
          //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1;
          i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL1_WHATSAPP_TEXT;
        }else if(pointer.biCampaignFlag==1){

          const isTEC = !this.authService.isAndinoCountry();
            let aux_number_campaign_ganamas  =pointer.numberCampaignGanamas
            
            if(isTEC && aux_number_campaign_ganamas<3){
             aux_number_campaign_ganamas = 1;
            }

          if(aux_number_campaign_ganamas==1){
         
            //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_2;
            i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL2_WHATSAPP_TEXT;
          }else{
            //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1;
            i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL1_WHATSAPP_TEXT;
          }
        }
        
        let paramsMessage ={ 
            producto: pointer.ganaMasProducts.trim(), 
            currencySymbol: params.currencySymbol.trim(), 
            threshold: pointer.ganaMasThreshold, 
            level: pointer.ganaMasProductLevel 
        };

        message = this.getParameterTextWhatsApp(i18nKeyAward);
          message = message.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return paramsMessage.hasOwnProperty(key) ? (paramsMessage as { [key: string]: any })[key] : '';
        });
        
        params.products += message;
      }
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);

    //let message = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_KEY_0;
    let message = StorageKeys.INICIOGANADOR_WHATSAPP_TEXT_KEY_0;

    if(item.message.placedOrdersSinceFirstOrderCnt==1){
      params.nroPedido = '2do';
      params.nroPedidoAnterior = '1era';
    }else if(item.message.placedOrdersSinceFirstOrderCnt==2){
      params.nroPedido = '3er';
      params.nroPedidoAnterior = '2da';
    }
    
    let text = this.getParameterTextWhatsApp(message);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });
       
    CommonUtils.handleClickCopy(text);

  }

  getShareMessage(item: any) {
    const favoriteName = item.knownAs?.trim() ? item.knownAs : item.name.split(" ")[0];

    let N1GanaMasAmount = this.parametersService.parameters.find(x => x.key == 'N1')?.value ?? 0;
    let productThreshold = item.message.ganaMasThreshold ?? 0;

    let params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year:this.HomeService.getCampaignYear(),
      campaign:this.HomeService.getCampaign(),
      cnsCode:item.code,
      premios:item.message.products,
      premiosAnterior:item.message?.lastProducts,
      products:'',
      linkCatalogo:'',
      currencySymbol: this.parametersService.parameters.find(x => x.key == 'CurrencySymbol')?.valueString,
      earningAmount: N1GanaMasAmount > productThreshold ? N1GanaMasAmount : productThreshold,
      level: item.message.earningLevelPlusQualifying,
      nroPedido: '',
      nroPedidoAnterior: ''
    }

    if(item.message.ganamasList !== null){
      for (let i = 0; i < item.message.ganamasList.length; i++) {
        let pointer = item.message.ganamasList[i];
        let message = ''
        let i18nKeyAward = '';
        if(pointer.biCampaignFlag==0){
          //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1;
          i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL1_WHATSAPP_TEXT;
        }else if(pointer.biCampaignFlag==1){
          if(pointer.numberCampaignGanamas==1){
            //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_2;
            i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL2_WHATSAPP_TEXT;
          }else{
            //i18nKeyAward = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_GANAMAS_LEVEL_1;
            i18nKeyAward = StorageKeys.INICIOGANADOR_LEVEL1_WHATSAPP_TEXT;
          }
        }
        
        let paramsMessage ={ 
            producto: pointer.ganaMasProducts.trim(), 
            currencySymbol: params.currencySymbol.trim(), 
            threshold: pointer.ganaMasThreshold, 
            level: pointer.ganaMasProductLevel 
        };

        message = this.getParameterTextWhatsApp(i18nKeyAward);
          message = message.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return paramsMessage.hasOwnProperty(key) ? (paramsMessage as { [key: string]: any })[key] : '';
        });
        
        params.products += message;
      }
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode,params.year,params.campaign,params.cnsCode);

    //let message = StorageKeys.WINNINGSTART_WHATSAPP_TEXT_I18N_KEY_0;
    let message = StorageKeys.INICIOGANADOR_WHATSAPP_TEXT_KEY_0;

    if(item.message.placedOrdersSinceFirstOrderCnt==1){
      params.nroPedido = '2do';
      params.nroPedidoAnterior = '1era';
    }else if(item.message.placedOrdersSinceFirstOrderCnt==2){
      params.nroPedido = '3er';
      params.nroPedidoAnterior = '2da';
    }
    
    let text = this.getParameterTextWhatsApp(message);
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

    if(!this.authService.isStaff() && this.authService.getUserCode()==item.code){
      return
    }

    let targetElement: HTMLElement = ($event.target as HTMLInputElement)

    if (!targetElement.classList.contains("warning") && !targetElement.classList.contains("warning-icon") && !targetElement.classList.contains("tooltip-arrow") && !targetElement.classList.contains("name")) {
    
      this.personalGroupService.codeSelected = item.code;
      this.deniedNavigationUserService.updateRoleNavigationConfig('inicio', 'inicio-ganador/detalle/' + encodeURIComponent(item.codeIdentifier));
      this.router.navigate(['inicio','inicio-ganador','detalle',item.codeIdentifier]);
    }
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  getParameterTextWhatsApp(keyParametro:string){

    const pantillaWsp = this.HomeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.INICIOGANADOR_WHATSAPP
    && x.codigoParametro==keyParametro)?.contenido;

    return pantillaWsp;
  }

  trackByFn(index: number, item: any): any {
    return item.code;
  }

}
