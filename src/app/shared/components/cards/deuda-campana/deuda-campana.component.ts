import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import dayjs from 'dayjs';
import { HomeService } from '../../../../modules/home/home.service';

import { DecimalPipe } from "@angular/common";
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { CardTypes, DeudaEstado2, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';


@Component({
    selector: 'app-deuda-campana',
    templateUrl: './deuda-campana.component.html',
    styleUrls: ['./deuda-campana.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class DeudaCampanaComponent implements OnInit {

  diffDays: number = 0;
  listDebtor: any;
  @Input() cardType: any
  @Input() allDebtors: any[] = [];
  @Input() isLoading: boolean | null = false;
  private _cachedDebtors: any[] = [];
  private _lastCardType: any = null;
  private _lastDebtorsSource: any[] = [];
  
  constructor(public HomeService: HomeService,
    public authService: AuthService,
    public _dataLayerService: DataLayerService,
    public translateService: TranslateService,
    private decimalPipe: DecimalPipe,
    public personalGroupService: GrupoPersonalService,
    private router: Router,
    public parametersService: ParametersService,
    public deniedNavigationUserService: DeniedNavigationUserService
  ) {

  }

  async ngOnInit() {
    this.HomeService.getCurrentCampaignFromLocalStorage();

    if (parseInt(this.cardType) == 14) {
      this._dataLayerService.logEvent("event_click_deuda_vencida", "click_deuda_vencida", "/inicio");
    }
    else {
      this._dataLayerService.logEvent("event_click_deuda_por_vencer", "click_deuda_por_vencer", "/inicio");
    }
    
    // Inicializar cache
    this._updateDebtorsCache();
  }

  public get debtors() {
    // Verificar si necesitamos actualizar el cache
    const currentCardType = parseInt(this.cardType);
    const currentDebtorsSource = this.allDebtors;
    
    // Actualizar cache solo si cambió el cardType o la fuente de datos
    if (this._lastCardType !== currentCardType || 
        this._lastDebtorsSource !== currentDebtorsSource ||
        this._cachedDebtors.length === 0) {
      this._updateDebtorsCache();
    }
    
    return this._cachedDebtors;
  }

  private _updateDebtorsCache() {
    const currentCardType = parseInt(this.cardType);
    this._cachedDebtors = this.allDebtors.filter((item) => {
      return item.message.cardType === currentCardType;
    });
    this._lastCardType = currentCardType;
    this._lastDebtorsSource = this.allDebtors;
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  getDays(strDebtEnd: string) {
    return this.HomeService.getDays(strDebtEnd);
  }

  sendEventContactarWhatsApp($event: Event, item: any) {
    $event.preventDefault();

    //!Importante , Iniciamos la llamada para traer los Mensajes x Servicio
    this.HomeService.getMessagesCampannaFromLocalStorageOrBackend().then(
      response =>{
        this.getWhatsAppMessage(item);
      }
    );

    if (this.authService.isStaff()) {
      return;
    }

    item.wasContacted = true;

    const cardType = parseInt(this.cardType);
    const cardTypeString = cardType === 14
      ? CardTypes.DEBTORS_EXPIRED
      : CardTypes.DEBTORS_DUE;
    const contentPage = cardType === 14
      ? ConstantesDataLayer.CONTENT_PAGE_VENCIDA
      : ConstantesDataLayer.CONTENT_PAGE_POR_VENCER;

    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp", item.phone, item.name, contentPage, item.code);

    this.HomeService.SendEventoContactConsultora(item.code, cardTypeString, 1).subscribe({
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

    if (this.authService.isStaff()) {
      return;
    }

    item.wasContacted = true;
/*
    const cardType = parseInt(this.cardType);
    const cardTypeString = cardType === 14
      ? CardTypes.DEBTORS_EXPIRED
      : CardTypes.DEBTORS_DUE;
    const contentPage = cardType === 14
      ? ConstantesDataLayer.CONTENT_PAGE_VENCIDA
      : ConstantesDataLayer.CONTENT_PAGE_POR_VENCER;*/

   // this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp", item.phone, item.name, contentPage, item.code);

   /*
    this.HomeService.SendEventoContactConsultora(item.code, cardTypeString, 1).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });
    */

    //this.getCopyMessage(item);
  }


  sendEventShare($event: Event, item: any) {
    $event.preventDefault();

    if (this.authService.isStaff()) {
      return;
    }

    item.wasContacted = true;

    const cardType = parseInt(this.cardType);
    const cardTypeString = cardType === 14
      ? CardTypes.DEBTORS_EXPIRED
      : CardTypes.DEBTORS_DUE;
    const contentPage = cardType === 14
      ? ConstantesDataLayer.CONTENT_PAGE_VENCIDA
      : ConstantesDataLayer.CONTENT_PAGE_POR_VENCER;

    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir", item.phone, item.name, contentPage, item.code);

    this.HomeService.SendEventoContactConsultora(item.code, cardTypeString, 3).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    this.getShareMessage(item);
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

    const cardType = parseInt(this.cardType);
    const cardTypeString = cardType === 14
      ? CardTypes.DEBTORS_EXPIRED
      : CardTypes.DEBTORS_DUE;
    const contentPage = cardType === 14
      ? ConstantesDataLayer.CONTENT_PAGE_VENCIDA
      : ConstantesDataLayer.CONTENT_PAGE_POR_VENCER;

    this._dataLayerService.logEventCardWhts("event_click_call", "Contactar_Call", item.phone, item.name, contentPage, item.code);

    this.HomeService.SendEventoContactConsultora(item.code, cardTypeString, 2).subscribe({
      next: (response) => { },
      error: (e) => {
        console.log(e);
      }
    });

    this.getCall(item);
  }

  sendEventVolverContactar($event: Event, item: any) {
    $event.preventDefault();

    if (this.authService.isStaff()) {
      return;
    }

    item.wasContacted = false;
  }

  async getShareMessage(item: any) {

    let diffDays;
    let favoriteName = "";
    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.name.split(" ")[0];
    }

    let MinimunAmountSales = this.decimalPipe.transform(item.message.threshold, '1.2-2', this.authService.getLocaleID());

    const parMinimunAmountSales = this.parametersService.parameters.find((param: any) => param.key === 'MinimunAmountSales').value;

    let parDateEndCurrentCampaign = this.HomeService.currentcampaign?.endDateCampaign;
    let momentDateEndCurrentCampaign = dayjs(parDateEndCurrentCampaign);
    parDateEndCurrentCampaign = momentDateEndCurrentCampaign.format("DD/MM/YYYY")

    let whatAppText = ""
    let paramsHello = {
      knownAs: favoriteName,
      level: item.message.earningLevelPlusQualifying || " ",
      premios: ''
    }

    let helloText: any = "";
    // let productText: any = "";
    let firsOrderText: any = "";
    let currentDebtText: any = "";

    if (item.message.products !== null && item.message.products.length > 0 ) {

      let hasProducts: boolean = false;
      hasProducts = true;
      let arr_premios = await Promise.all(item.message.products
        .map(async (x: any) => {
          const thresholdProduct = this.decimalPipe.transform(x.threshold, '1.2-2', this.authService.getLocaleID());
          let i18nKeyAward = '';
          if(x.bi_campaign_flag==0){
            //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
            i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0;
          } else if(x.bi_campaign_flag==1){
            if(x.number_campaign_ganamas==1){
              //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_1;
              i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_1;
            }else{
              //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
              i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0;
            }            
          }

          let params = {
            premio: x.product_description.trim(),
            level: x.level_award_product.trim(),
            symbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
            threshold : thresholdProduct
          }

          var text_whatsapp = this.getParameterTextWhatsApp(i18nKeyAward);
          text_whatsapp = text_whatsapp.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
          });

          return text_whatsapp;
        })
      );
      paramsHello.premios = arr_premios.join('\r\n ');
      
      let i18nKey;
      if (hasProducts) {
          //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_2;
          i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_2;
      } else if (item.message.productsCnt == 1) {
          //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_1;
          i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_1;
      } else {
        //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_0;
        i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_0;
      }

      helloText = this.getParameterTextWhatsApp(i18nKey);
        helloText = helloText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsHello.hasOwnProperty(key) ? (paramsHello as { [key: string]: any })[key] : '';
      });

      whatAppText += helloText;

      if (item.message.threshold != parMinimunAmountSales) { //revisar aca

        let paramsFOrder={ currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol), minimalAmount: MinimunAmountSales, dateEndCurrentCampaign: parDateEndCurrentCampaign }

          firsOrderText = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_FORDER_WHATSAPP_TEXT);
          firsOrderText = firsOrderText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
          return paramsFOrder.hasOwnProperty(key) ? (paramsFOrder as { [key: string]: any })[key] : '';
        });

        whatAppText += firsOrderText;
      } 
      
      else {

        currentDebtText = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_CDEBT_WHATSAPP_TEXT);

        whatAppText += currentDebtText;
      }

    } else {

      helloText= this.getParameterTextWhatsApp(StorageKeys.DEUDAS_HELLO_WHATSAPP_TEXT);
      helloText = helloText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsHello.hasOwnProperty(key) ? (paramsHello as { [key: string]: any })[key] : '';
      });

      whatAppText += helloText;
    }

    //Se obtiene solo las deudas del tab actual es decir solo vencidas o solo por vencer
    const listDebtors = this.debtors.filter((debtor) => {
      return debtor.code == item.code
    });

    const cardType = parseInt(this.cardType);
    if (cardType === 14) {
      //CARD VENCIDA
      // Ordena los registros por la fecha `debtEnd` de la más antigua a la más reciente
      listDebtors.sort((a: any, b: any) => {
        const dateA = dayjs(a.message.debtEnd, 'YYYY-MM-DD'); // Asegúrate de que el formato coincida con el de tus strings
        const dateB = dayjs(b.message.debtEnd, 'YYYY-MM-DD');
        return dateA.diff(dateB); // Compara las fechas
      });
    }

    const sum = listDebtors.reduce((accumulator: any, debtor: any) => {
      return accumulator + debtor.message.subTotal;
    }, 0);

    // Procesa cada registro en el array ordenado usando for...of con await
    for (const debtor of listDebtors) {
      debtor.wasContacted = true;
      let momentDebtEnd = dayjs(debtor.message.debtEnd).startOf('day');
      let Now = dayjs().startOf('day');

      diffDays = momentDebtEnd.diff(Now, "days");

      let diffDaysMessage = ''
      if (diffDays < 0) {
        diffDaysMessage = "Venció hace " + Math.abs(diffDays) + " días"
      }
      if (diffDays == -1) {
        diffDaysMessage = "Venció ayer"
      }
      if (diffDays == 0) {
        diffDaysMessage = "Vence hoy"
      }
      if (diffDays > 1) {
        diffDaysMessage = "Vence en " + Math.abs(diffDays) + " días"
      }
      if (diffDays == 1) {
        diffDaysMessage = "Vence Mañana"
      }

      let params = {
        currencySymbol: this.getValidateCurrentSymbol(debtor.message.currencySymbol),
        subTotal: this.decimalPipe.transform(debtor.message.subTotal, '1.2-2', this.authService.getLocaleID()),
        debtEnd: dayjs(debtor.message.debtEnd).format("DD/MM/YYYY"),
        diffDays: diffDaysMessage,
        capital: this.decimalPipe.transform(debtor.message.capital, '1.2-2', this.authService.getLocaleID()),
        bills: this.decimalPipe.transform(debtor.message.bills, '1.2-2', this.authService.getLocaleID()),
        interests: this.decimalPipe.transform(debtor.message.interests, '1.2-2', this.authService.getLocaleID()),
        code: item.code,
      }

      let body = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_DEBT_WHATSAPP_TEXT);
        body = body.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
      });

      whatAppText += body;
    }

    let paramsPost = {
      countryCode: this.authService.getCountryCode(),
      year: this.HomeService.getCampaignYear(),
      campaign: this.HomeService.getCampaign(),
      cnsCode: item.code,
      debtTotal: this.decimalPipe.transform(sum, '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    }

    paramsPost.linkCatalogo = this.HomeService.getCatalogLink(paramsPost.countryCode, paramsPost.year, paramsPost.campaign, paramsPost.cnsCode);

    let post = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_TOTAL_WHATSAPP_TEXT);
      post = post.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
      return paramsPost.hasOwnProperty(key) ? (paramsPost as { [key: string]: any })[key] : '';
    });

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

  }

  async getWhatsAppMessage(item: any) {
 
    let diffDays;

    let favoriteName = "";

    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    let MinimunAmountSales = this.decimalPipe.transform(item.message.threshold, '1.2-2', this.authService.getLocaleID());

    const parMinimunAmountSales = this.parametersService.parameters.find((param: any) => param.key === 'MinimunAmountSales').value;

    let parDateEndCurrentCampaign = this.HomeService.currentcampaign?.endDateCampaign;
    let momentDateEndCurrentCampaign = dayjs(parDateEndCurrentCampaign);
    parDateEndCurrentCampaign = momentDateEndCurrentCampaign.format("DD/MM/YYYY")

    let whatAppText = ""
    let paramsHello = {
      knownAs: favoriteName,
      level: item.message.earningLevelPlusQualifying || " ",
      premios: ''
    }

    let helloText: any = "";
    // let productText: any = "";
    let firsOrderText: any = "";
    let currentDebtText: any = "";
    

    if (item.message.products !== null && item.message.products.length > 0 ) {
      let hasProducts: boolean = false;
      hasProducts = true;
      let arr_premios = await Promise.all(item.message.products
        .map(async (x: any) => {
          const thresholdProduct = this.decimalPipe.transform(x.threshold, '1.2-2', this.authService.getLocaleID());
          let i18nKeyAward = '';
          if(x.bi_campaign_flag==0){
            //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
            i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0;
          } else if(x.bi_campaign_flag==1){
            const isTEC = !this.authService.isAndinoCountry();
            let aux_number_campaign_ganamas = x.number_campaign_ganamas

            if (isTEC && aux_number_campaign_ganamas < 3) {
              aux_number_campaign_ganamas = 1;
            }

            if (aux_number_campaign_ganamas == 1) {
              //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_1;
              i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_1;
            }else{
              //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
              i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0;
            }            
          }

            let params = {
            premio: x.product_description.trim(),
            level: x.level_award_product.trim(),
            symbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
            threshold : thresholdProduct
          }

          var text_whatsapp = this.getParameterTextWhatsApp(i18nKeyAward);
          text_whatsapp = text_whatsapp.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
          });

          return text_whatsapp;
        })
      );
      paramsHello.premios = arr_premios.join('\r\n ');
      
      let i18nKey;
      if (hasProducts) {
          //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_2;
          i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_2;
      } else if (item.message.productsCnt == 1) {
          //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_1;
          i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_1;
      } else {
        //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_0;
        i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_0;
      }

        helloText = this.getParameterTextWhatsApp(i18nKey);
        helloText = helloText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsHello.hasOwnProperty(key) ? (paramsHello as { [key: string]: any })[key] : '';
      });

      whatAppText += helloText;

      if (item.message.threshold != parMinimunAmountSales) {

        let paramsFOrder={ currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol), minimalAmount: MinimunAmountSales, dateEndCurrentCampaign: parDateEndCurrentCampaign }

          firsOrderText = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_FORDER_WHATSAPP_TEXT);
          firsOrderText = firsOrderText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
          return paramsFOrder.hasOwnProperty(key) ? (paramsFOrder as { [key: string]: any })[key] : '';
        });

        whatAppText += firsOrderText;
      } else {

        currentDebtText = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_CDEBT_WHATSAPP_TEXT);
        whatAppText += currentDebtText;
      }

    } else {
      
      helloText= this.getParameterTextWhatsApp(StorageKeys.DEUDAS_HELLO_WHATSAPP_TEXT);
      helloText = helloText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsHello.hasOwnProperty(key) ? (paramsHello as { [key: string]: any })[key] : '';
      });

      whatAppText += helloText;
    }



    //Se obtiene solo las deudas del tab actual es decir solo vencidas o solo por vencer
    const listDebtors = this.debtors.filter((debtor) => {
      return debtor.code == item.code
    });

    const cardType = parseInt(this.cardType);
    if (cardType === 14) {
      //CARD VENCIDA
      // Ordena los registros por la fecha `debtEnd` de la más antigua a la más reciente
      listDebtors.sort((a: any, b: any) => {
        const dateA = dayjs(a.message.debtEnd, 'YYYY-MM-DD'); // Asegúrate de que el formato coincida con el de tus strings
        const dateB = dayjs(b.message.debtEnd, 'YYYY-MM-DD');
        return dateA.diff(dateB); // Compara las fechas
      });
    }

    const sum = listDebtors.reduce((accumulator: any, debtor: any) => {
      return accumulator + debtor.message.subTotal;
    }, 0);

    // Procesa cada registro en el array ordenado usando for...of con await
    for (const debtor of listDebtors) {
      debtor.wasContacted = true;
      let momentDebtEnd = dayjs(debtor.message.debtEnd).startOf('day');
      let Now = dayjs().startOf('day');

      diffDays = momentDebtEnd.diff(Now, "days");

      let diffDaysMessage = ''
      if (diffDays < 0) {
        diffDaysMessage = "Venció hace " + Math.abs(diffDays) + " días"
      }
      if (diffDays == -1) {
        diffDaysMessage = "Venció ayer"
      }
      if (diffDays == 0) {
        diffDaysMessage = "Vence hoy"
      }
      if (diffDays > 1) {
        diffDaysMessage = "Vence en " + Math.abs(diffDays) + " días"
      }
      if (diffDays == 1) {
        diffDaysMessage = "Vence Mañana"
      }

      let params = {
        currencySymbol: this.getValidateCurrentSymbol(debtor.message.currencySymbol),
        subTotal: this.decimalPipe.transform(debtor.message.subTotal, '1.2-2', this.authService.getLocaleID()),
        debtEnd: dayjs(debtor.message.debtEnd).format("DD/MM/YYYY"),
        diffDays: diffDaysMessage,
        capital: this.decimalPipe.transform(debtor.message.capital, '1.2-2', this.authService.getLocaleID()),
        bills: this.decimalPipe.transform(debtor.message.bills, '1.2-2', this.authService.getLocaleID()),
        interests: this.decimalPipe.transform(debtor.message.interests, '1.2-2', this.authService.getLocaleID()),
        code: item.code,
      }

      let body = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_DEBT_WHATSAPP_TEXT);
        body = body.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
      });

      whatAppText += body;
    }

    let paramsPost = {
      countryCode: this.authService.getCountryCode(),
      year: this.HomeService.getCampaignYear(),
      campaign: this.HomeService.getCampaign(),
      cnsCode: item.code,
      debtTotal: this.decimalPipe.transform(sum, '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    }

    paramsPost.linkCatalogo = this.HomeService.getCatalogLink(paramsPost.countryCode, paramsPost.year, paramsPost.campaign, paramsPost.cnsCode);

    let post = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_TOTAL_WHATSAPP_TEXT);
        post = post.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsPost.hasOwnProperty(key) ? (paramsPost as { [key: string]: any })[key] : '';
    });

    whatAppText += post;

    let link = document.createElement('a');
    let url = StorageKeys.getWhatAppLink(item.phone ,whatAppText);
    CommonUtils.handleClickRedirect(link, url);
    window.URL.revokeObjectURL(url);
    link.remove();
  }

  async getCopyMessage(item: any) {
 
    let diffDays;

    let favoriteName = "";

    favoriteName = item.knownAs;

    if (!item.knownAs?.trim()) {
      favoriteName = item.firstName;
    }

    let MinimunAmountSales = this.decimalPipe.transform(item.message.threshold, '1.2-2', this.authService.getLocaleID());

    const parMinimunAmountSales = this.parametersService.parameters.find((param: any) => param.key === 'MinimunAmountSales').value;

    let parDateEndCurrentCampaign = this.HomeService.currentcampaign?.endDateCampaign;
    let momentDateEndCurrentCampaign = dayjs(parDateEndCurrentCampaign);
    parDateEndCurrentCampaign = momentDateEndCurrentCampaign.format("DD/MM/YYYY")

    let whatAppText = ""
    let paramsHello = {
      knownAs: favoriteName,
      level: item.message.earningLevelPlusQualifying || " ",
      premios: ''
    }

    let helloText: any = "";
    // let productText: any = "";
    let firsOrderText: any = "";
    let currentDebtText: any = "";
    

    if (item.message.products !== null && item.message.products.length > 0 ) {
      let hasProducts: boolean = false;
      hasProducts = true;
      let arr_premios = await Promise.all(item.message.products
        .map(async (x: any) => {
          const thresholdProduct = this.decimalPipe.transform(x.threshold, '1.2-2', this.authService.getLocaleID());
          let i18nKeyAward = '';
          if(x.bi_campaign_flag==0){
            //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
            i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0;
          } else if(x.bi_campaign_flag==1){

            const isTEC = !this.authService.isAndinoCountry();
            let aux_number_campaign_ganamas = x.number_campaign_ganamas

            if (isTEC && aux_number_campaign_ganamas < 3) {
              aux_number_campaign_ganamas = 1;
            }

            if (aux_number_campaign_ganamas == 1) {
              //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_1;
              i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_1;
            }else{
              //i18nKeyAward = StorageKeys.DEBTORS_REWARD_PRODUCT_WHATSAPP_TEXT_AWARD_I18N_KEY_0;
              i18nKeyAward = StorageKeys.DEUDAS_AWARD_WHATSAPP_TEXT_KEY_0;
            }            
          }

          let params = {
            premio: x.product_description.trim(),
            level: x.level_award_product.trim(),
            symbol: this.getValidateCurrentSymbol(item.message.currencySymbol),
            threshold : thresholdProduct
          }

          var text_whatsapp = this.getParameterTextWhatsApp(i18nKeyAward);
          text_whatsapp = text_whatsapp.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
            return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
          });

          return text_whatsapp;
        
        })
      );
      paramsHello.premios = arr_premios.join('\r\n ');
      
      let i18nKey;
      if (hasProducts) {
          //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_2;
          i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_2;
      } else if (item.message.productsCnt == 1) {
          //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_1;
          i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_1;
      } else {
        //i18nKey = StorageKeys.DEBTORS_HELLOREWARD_WHATSAPP_TEXT_I18N_KEY_0;
         i18nKey = StorageKeys.DEUDAS_REWARD_WHATSAPP_TEXT_KEY_0;
      }

      helloText = this.getParameterTextWhatsApp(i18nKey);
        helloText = helloText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsHello.hasOwnProperty(key) ? (paramsHello as { [key: string]: any })[key] : '';
      });

      whatAppText += helloText;

      if (item.message.threshold != parMinimunAmountSales) {
        
        let paramsFOrder={ currencySymbol: this.getValidateCurrentSymbol(item.message.currencySymbol), minimalAmount: MinimunAmountSales, dateEndCurrentCampaign: parDateEndCurrentCampaign }

        firsOrderText = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_FORDER_WHATSAPP_TEXT);
        firsOrderText = firsOrderText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsFOrder.hasOwnProperty(key) ? (paramsFOrder as { [key: string]: any })[key] : '';
      });
        whatAppText += firsOrderText;
      } else {
        currentDebtText = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_CDEBT_WHATSAPP_TEXT);
        whatAppText += currentDebtText;
      }

    } else {

      helloText= this.getParameterTextWhatsApp(StorageKeys.DEUDAS_HELLO_WHATSAPP_TEXT);
      helloText = helloText.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsHello.hasOwnProperty(key) ? (paramsHello as { [key: string]: any })[key] : '';
      });
      whatAppText += helloText;
    }



    //Se obtiene solo las deudas del tab actual es decir solo vencidas o solo por vencer
    const listDebtors = this.debtors.filter((debtor) => {
      return debtor.code == item.code
    });

    const cardType = parseInt(this.cardType);
    if (cardType === 14) {
      //CARD VENCIDA
      // Ordena los registros por la fecha `debtEnd` de la más antigua a la más reciente
      listDebtors.sort((a: any, b: any) => {
        const dateA = dayjs(a.message.debtEnd, 'YYYY-MM-DD'); // Asegúrate de que el formato coincida con el de tus strings
        const dateB = dayjs(b.message.debtEnd, 'YYYY-MM-DD');
        return dateA.diff(dateB); // Compara las fechas
      });
    }

    const sum = listDebtors.reduce((accumulator: any, debtor: any) => {
      return accumulator + debtor.message.subTotal;
    }, 0);

    // Procesa cada registro en el array ordenado usando for...of con await
    for (const debtor of listDebtors) {
      debtor.wasContacted = true;
      let momentDebtEnd = dayjs(debtor.message.debtEnd).startOf('day');
      let Now = dayjs().startOf('day');

      diffDays = momentDebtEnd.diff(Now, "days");

      let diffDaysMessage = ''
      if (diffDays < 0) {
        diffDaysMessage = "Venció hace " + Math.abs(diffDays) + " días"
      }
      if (diffDays == -1) {
        diffDaysMessage = "Venció ayer"
      }
      if (diffDays == 0) {
        diffDaysMessage = "Vence hoy"
      }
      if (diffDays > 1) {
        diffDaysMessage = "Vence en " + Math.abs(diffDays) + " días"
      }
      if (diffDays == 1) {
        diffDaysMessage = "Vence Mañana"
      }

      let params = {
        currencySymbol: this.getValidateCurrentSymbol(debtor.message.currencySymbol),
        subTotal: this.decimalPipe.transform(debtor.message.subTotal, '1.2-2', this.authService.getLocaleID()),
        debtEnd: dayjs(debtor.message.debtEnd).format("DD/MM/YYYY"),
        diffDays: diffDaysMessage,
        capital: this.decimalPipe.transform(debtor.message.capital, '1.2-2', this.authService.getLocaleID()),
        bills: this.decimalPipe.transform(debtor.message.bills, '1.2-2', this.authService.getLocaleID()),
        interests: this.decimalPipe.transform(debtor.message.interests, '1.2-2', this.authService.getLocaleID()),
        code: item.code,
      }

      let body = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_DEBT_WHATSAPP_TEXT);
        body = body.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return params.hasOwnProperty(key) ? (params as { [key: string]: any })[key] : '';
      });

      whatAppText += body;
    }

    let paramsPost = {
      countryCode: this.authService.getCountryCode(),
      year: this.HomeService.getCampaignYear(),
      campaign: this.HomeService.getCampaign(),
      cnsCode: item.code,
      debtTotal: this.decimalPipe.transform(sum, '1.2-2', this.authService.getLocaleID()),
      linkCatalogo: ''
    }

    paramsPost.linkCatalogo = this.HomeService.getCatalogLink(paramsPost.countryCode, paramsPost.year, paramsPost.campaign, paramsPost.cnsCode);

    let post = this.getParameterTextWhatsApp(StorageKeys.DEUDAS_TOTAL_WHATSAPP_TEXT);
        post = post.replace(/\{\{(.*?)\}\}/g, (_: any, key: any) => {
        return paramsPost.hasOwnProperty(key) ? (paramsPost as { [key: string]: any })[key] : '';
      });

    whatAppText += post;

    //let link = document.createElement('a');
    //let url = StorageKeys.getWhatAppLink(item.phone ,whatAppText);
    CommonUtils.handleClickCopy(whatAppText);
    //window.URL.revokeObjectURL(url);
    //link.remove();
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

    if(!this.authService.isStaff()  && this.authService.getUserCode()==item.code){
      return
    }

    let targetElement: HTMLElement = ($event.target as HTMLInputElement)

    if (!targetElement.classList.contains("warning") && !targetElement.classList.contains("warning-icon") && !targetElement.classList.contains("tooltip-arrow") && !targetElement.classList.contains("name")) {

      this.personalGroupService.codeSelected = item.code;

      let tipoCard = this.cardType == 14 ? 'deuda-vencida' : 'deuda-por-vencer';
      this.deniedNavigationUserService.updateRoleNavigationConfig('inicio',`${tipoCard}/detalle/` + encodeURIComponent(item.codeIdentifier));
      this.router.navigate(['inicio',tipoCard,'detalle',item.codeIdentifier]);
    }
  }

  mostrarEstado2(descripcion: string) {
    return DeudaEstado2.some(x => x.Descripcion && descripcion && x.Descripcion.toLowerCase() == descripcion.toLowerCase());
  }

  claseEstado2(descripcion: string) {
    return DeudaEstado2.filter(x => x.Descripcion && descripcion && x.Descripcion.toLowerCase() == descripcion.toLowerCase())[0]?.Clase ?? "";
  }

  trackByDebtorCode(index: number, item: any): any {
    return item?.code || index;
  }

  getParameterTextWhatsApp(keyParametro:string){

    const pantillaWsp = this.HomeService.dataMessages?.find((x:any)=>x.codigoGrupo== StorageKeys.DEUDAS_WHATSAPP
    && x.codigoParametro==keyParametro)?.contenido;

    return pantillaWsp;
  }

  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

}