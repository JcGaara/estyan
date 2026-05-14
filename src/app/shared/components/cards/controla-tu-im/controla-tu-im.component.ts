import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { firstValueFrom } from 'rxjs';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
@Component({
    selector: 'app-controla-tu-im',
    templateUrl: './controla-tu-im.component.html',
    styleUrls: ['./controla-tu-im.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class ControlaTuIMComponent {
  @Input() data: any[] = [];
  @Input() isLoading: boolean | null = false;
  
  diffDays:number=0;
  url = "";
  listDebtor:any;
  
  constructor( public HomeService : HomeService,
    public authService: AuthService, 
    public _dataLayerService:DataLayerService, 
    public translateService:TranslateService,
    public lastUpdateService: LastUpdateService    
    ){



    }


  getDays(strDebtEnd:string){
    return this.HomeService.getDays(strDebtEnd);
  }

  sendEventContactarWhatsApp($event:Event, item: any){
    $event.preventDefault();
    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp", item.phone, item.name, "/inicio/controla_tu_im",item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.DEBTORSTOIMPROVEIM,1).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    this.getWhatsAppMessage(item);
  }

  sendEventContactarCall($event:Event, item: any){
    $event.preventDefault();
    item.wasContacted = true;

    this._dataLayerService.logEventCardWhts("event_click_call", "Contactar_Call", item.phone, item.name, "/inicio/controla_tu_im",item.code);

    this.HomeService.SendEventoContactConsultora(item.code,CardTypes.DEBTORSTOIMPROVEIM,2).subscribe({
      next: (response) => {},
      error: (e) => {
        console.log(e);
      }
    });

    this.getCall(item);
  }

  sendEventVolverContactar($event:Event, item: any){
    $event.preventDefault();
    item.wasContacted = false;
  }
  
  async getWhatsAppMessage(item: any) {

    let diffDays;
    let lastUpdate = "";

    if (LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) != '') {
      lastUpdate = LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) || "";
    }
    
    if(!this.lastUpdateService.showLastUpdate){
      const now = new Date();
      lastUpdate =
          now.getFullYear() + '-' +
          String(now.getMonth() + 1).padStart(2, '0') + '-' +
          String(now.getDate()).padStart(2, '0') + 'T' +
          String(now.getHours()).padStart(2, '0') + ':' +
          String(now.getMinutes()).padStart(2, '0') + ':' +
          String(now.getSeconds()).padStart(2, '0');
    }

    let momentLasUdapte = dayjs(lastUpdate); 
    let favoriteName="";

    favoriteName = item.knownAs;

    if(! item.knownAs?.trim()){
      favoriteName= item.name.split(" ")[0];
    }

    this.listDebtor= this.HomeService.improve_im.filter((im)=>{
      return im.code==item.code
    });

    const sum = this.listDebtor.reduce((accumulator:any, debtor:any) => {
      return accumulator + debtor.message.subTotal;
    }, 0);

    let whatAppText=""
    let paramsPre = {
      knownAs: favoriteName
    }

    let requestDataPre = this.translateService.get('home.cards.improve_im.whatsAppTextPre', paramsPre);
    let pre: any = await firstValueFrom(requestDataPre); 

    whatAppText+= pre;

    this.listDebtor.forEach(async (debtor:any) => {

      let momentDebtEnd = dayjs(debtor.message.debtEnd).startOf('day');
      let Now = dayjs().startOf('day');
  
      diffDays = momentDebtEnd.diff(Now, "days");
      
      let diffDaysMessage = ''
      if(diffDays < 0){
        diffDaysMessage= "Venció hace "+Math.abs(diffDays)+" días"
      }
      if(diffDays == -1){
        diffDaysMessage= "Venció ayer"
      }
      if(diffDays == 0){
        diffDaysMessage = "Vence hoy"
      }
      if(diffDays >  1){
        diffDaysMessage="Vence en "+Math.abs(diffDays)+" días"
      }
      if(diffDays == 1){
        diffDaysMessage = "Vence Mañana"
      }

      let params = {
        currencySymbol: this.getValidateCurrentSymbol(debtor.message.currencySymbol),
        subTotal: debtor.message.subTotal,
        debtEnd: dayjs(debtor.message.debtEnd).format("DD/MM/YYYY"),
        diffDays: diffDaysMessage,
        capital: debtor.message.capital.toFixed(2),
        bills: debtor.message.bills.toFixed(2),
        interests: debtor.message.interests.toFixed(2),
        code: item.code,
      }

      let requestData = this.translateService.get('home.cards.improve_im.whatsAppText', params);
      let body: any = await firstValueFrom(requestData);  
      whatAppText+= body;
      
    });  

    let paramsPost = {
      lastUpdate: momentLasUdapte.format("DD/MM/YYYY") + " a las " + momentLasUdapte.format("hh:mm A"),
      debtTotal: sum.toFixed(2)
    }

    let requestDataPost = this.translateService.get('home.cards.improve_im.whatsAppTextPost', paramsPost);
    let post: any = await firstValueFrom(requestDataPost); 

    whatAppText+= post;
    
    let link = document.createElement('a');
    let url = StorageKeys.getWhatAppLink(item.phone ,whatAppText);
    CommonUtils.handleClickRedirect(link, url);
    window.URL.revokeObjectURL(url);
    link.remove();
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

  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

  trackByFn(index: number, item: any): any {
    return item.code;
  }
}
