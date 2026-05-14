import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HomeService } from '../../../../modules/home/home.service';

import { AuthService } from 'src/app/modules/auth/auth.service';
import { TranslateService } from '@ngx-translate/core';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DecimalPipe } from '@angular/common';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { Router } from '@angular/router';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';

@Component({
    selector: 'app-retener',
    templateUrl: './retener.component.html',
    styleUrls: ['./retener.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class RetenerComponent {
  name = 'Angular';
  @Input() data: any[] = [];
  @Input() isLoading: boolean | null = false;
  mostrar: any = false
  constructor(public HomeService: HomeService,
    public authService: AuthService,
    public _dataLayerService: DataLayerService,
    public translateService: TranslateService,
    public decimalPipe: DecimalPipe,
    public personalGroupService: GrupoPersonalService,
    private router: Router,
    public parametersService: ParametersService,
    public deniedNavigationUserService: DeniedNavigationUserService
  ) {

  }

  changeIcono() {
    this.mostrar = true
  }

  sendEventContactarWhatsApp($event: Event, item: any) {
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
      , ConstantesDataLayer.CONTENT_PAGE_RETENER
      , item.code);

    this.HomeService.SendEventoContactConsultora(item.code, CardTypes.RETAIN, 1).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    //this.getWhatsAppMessage(item);
  }


  sendEventContactarCopy($event: Event, item: any) {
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
      , ConstantesDataLayer.CONTENT_PAGE_RETENER
      , item.code);*/

    this.HomeService.SendEventoContactConsultora(item.code, CardTypes.RETAIN, 3).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    //this.getCopyMessage(item);
  }


  sendEventShare($event: Event, item: any) {
    $event.preventDefault();

    if (this.authService.isStaff()){
      return;
    }

    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir"
      , item.phone, item.name
      , ConstantesDataLayer.CONTENT_PAGE_RETENER
      , item.code);

    this.HomeService.SendEventoContactConsultora(item.code, CardTypes.RETAIN, 1).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    this.getShareMessage(item);
  }

  sendEventContactarCall($event: Event, item: any) {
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
      , ConstantesDataLayer.CONTENT_PAGE_RETENER
      , item.code);

    this.HomeService.SendEventoContactConsultora(item.code, CardTypes.RETAIN, 2).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    this.getCall(item);
  }

  sendEventVolverContactar($event: Event, item: any) {
    $event.preventDefault();
    if (this.authService.isStaff()){
      return;
    }
    item.wasContacted = false;
  }

  async getWhatsAppMessage(item: any) {

    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    
    //const parMinimunAmountSales = this.parametersService.parameters.find((param: any) => param.key === 'MinimunAmountSales').value;

    const params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year: this.HomeService.getCampaignYear(),
      campaign: this.HomeService.getCampaign(),
      cnsCode: item.code,
      currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
      pv: this.decimalPipe.transform(item.message.pv, '1.2-2', this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifying,
      premios: '',
      threshold: this.decimalPipe.transform(item.message.threshold, '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    };
    
    let hasProducts: boolean = false;
    if (item.message.products !== null && item.message.products.length > 0) {
      hasProducts = true;
      let arr_premios = await Promise.all(item.message.products
        .map(async (x: any) => {
          const thresholdProduct = this.decimalPipe.transform(x.threshold, '1.2-2', this.authService.getLocaleID());
          let i18nKeyAward = '';
          if(x.bi_campaign_flag==0){
            //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
            i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_0;
          } else if(x.bi_campaign_flag==1){

            const isTEC = !this.authService.isAndinoCountry();
            let aux_number_campaign_ganamas  =x.number_campaign_ganamas
            
            if(isTEC && aux_number_campaign_ganamas<3){
             aux_number_campaign_ganamas = 1;
            }

            if(aux_number_campaign_ganamas==1){
              //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_1;
               i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_1;
            }else{
              //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
               i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_0;
            }            
          }
          
          let params = {
            premio: x.product_description.trim(),
            level: x.level_award_product.trim(),
            symbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
            threshold : thresholdProduct
          }

          var premios_text = this.getParameterTextWhatsApp(i18nKeyAward);
          premios_text = premios_text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
          });

          return premios_text;
        })
      );
      params.premios = arr_premios.join('\r\n ');
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode, params.year, params.campaign, params.cnsCode);

    let i18nKey;
    if (hasProducts) {
        //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_2;
        i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.productsCnt == 1) {
        //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_1;
        i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_1;
    } else {
      //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_0;
      i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_0;
    }


      let text = this.getParameterTextWhatsApp(i18nKey);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });
      
      
      const url = StorageKeys.getWhatAppLink(item.phone, text);
      const link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
  }


  async getCopyMessage(item: any) {

    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    
    //const parMinimunAmountSales = this.parametersService.parameters.find((param: any) => param.key === 'MinimunAmountSales').value;

    const params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year: this.HomeService.getCampaignYear(),
      campaign: this.HomeService.getCampaign(),
      cnsCode: item.code,
      currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
      pv: this.decimalPipe.transform(item.message.pv, '1.2-2', this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifying,
      premios: '',
      threshold: this.decimalPipe.transform(item.message.threshold, '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    };
    
    let hasProducts: boolean = false;
    if (item.message.products !== null && item.message.products.length > 0) {
      hasProducts = true;
      let arr_premios = await Promise.all(item.message.products
        .map(async (x: any) => {
          const thresholdProduct = this.decimalPipe.transform(x.threshold, '1.2-2', this.authService.getLocaleID());
          let i18nKeyAward = '';
          if(x.bi_campaign_flag==0){
            //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
            i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_0;
          } else if(x.bi_campaign_flag==1){

                        const isTEC = !this.authService.isAndinoCountry();
            let aux_number_campaign_ganamas  =x.number_campaign_ganamas
            
            if(isTEC && aux_number_campaign_ganamas<3){
             aux_number_campaign_ganamas = 1;
            }
            
            if(aux_number_campaign_ganamas==1){
              //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_1;
              i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_1;
            }else{
              //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
              i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_0;
            }            
          }
          
          let params = {
            premio: x.product_description.trim(),
            level: x.level_award_product.trim(),
            symbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
            threshold : thresholdProduct
          }

          var premios_text = this.getParameterTextWhatsApp(i18nKeyAward);
          premios_text = premios_text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
          });

          return premios_text;
        })
      );
      params.premios = arr_premios.join('\r\n ');
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode, params.year, params.campaign, params.cnsCode);

    let i18nKey;
    if (hasProducts) {
        //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_2;
        i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.productsCnt == 1) {
        //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_1;
        i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_1;
    } else {
      //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_0;
      i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_0;
    }

    let text = this.getParameterTextWhatsApp(i18nKey);
      text = text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
    });

    CommonUtils.handleClickCopy(text);

  }

  async getShareMessage(item: any) {

    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.name.split(" ")[0];
    }

    
    //const parMinimunAmountSales = this.parametersService.parameters.find((param: any) => param.key === 'MinimunAmountSales').value;

    const params = {
      knownAs: favoriteName,
      countryCode: this.authService.getCountryCode(),
      year: this.HomeService.getCampaignYear(),
      campaign: this.HomeService.getCampaign(),
      cnsCode: item.code,
      currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
      pv: this.decimalPipe.transform(item.message.pv, '1.2-2', this.authService.getLocaleID()),
      level: item.message.earningLevelPlusQualifying,
      premios: '',
      threshold: this.decimalPipe.transform(item.message.threshold, '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    };
    
    let hasProducts: boolean = false;
    if (item.message.products !== null && item.message.products.length > 0) {
      hasProducts = true;
      let arr_premios = await Promise.all(item.message.products
        .map(async (x: any) => {
          const thresholdProduct = this.decimalPipe.transform(x.threshold, '1.2-2', this.authService.getLocaleID());
          let i18nKeyAward = '';
          if(x.bi_campaign_flag==0){
            //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
            i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_0;
          } else if(x.bi_campaign_flag==1){
            if(x.number_campaign_ganamas==1){
              //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_1;
              i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_1;
            }else{
              //i18nKeyAward = StorageKeys.RETAIN_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
               i18nKeyAward = StorageKeys.RETENER_AWARD_WHATSAPP_TEXT_KEY_0;
            }            
          }
          
          let params = {
            premio: x.product_description.trim(),
            level: x.level_award_product.trim(),
            symbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
            threshold : thresholdProduct
          }

          var premios_text = this.getParameterTextWhatsApp(i18nKeyAward);
          premios_text = premios_text.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
          });

          return premios_text;
        })
      );
      params.premios = arr_premios.join('\r\n ');
    }

    params.linkCatalogo = this.HomeService.getCatalogLink(params.countryCode, params.year, params.campaign, params.cnsCode);

    let i18nKey;
    if (hasProducts) {
        //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_2;
        i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_2;
    } else if (item.message.productsCnt == 1) {
        //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_1;
        i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_1;
    } else {
       //i18nKey = StorageKeys.RETAIN_WHATSAPP_TEXT_I18N_KEY_0;
       i18nKey = StorageKeys.RETENER_WHATSAPP_TEXT_KEY_0;
    }

      let text = this.getParameterTextWhatsApp(i18nKey);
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

    /*let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.name.split(" ")[0];
    }*/

    let url = "tel:" + item.phone;

    if (url) {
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
      this.deniedNavigationUserService.updateRoleNavigationConfig('inicio', 'retener/detalle/' + encodeURIComponent(item.codeIdentifier));
      this.router.navigate(['inicio','retener','detalle', item.codeIdentifier]);
    }
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  getParameterTextWhatsApp(keyParametro:string){

    const pantillaWsp = this.HomeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.RETENER_WHATSAPP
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
