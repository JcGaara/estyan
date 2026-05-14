import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { firstValueFrom } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { CommonUtils } from 'src/app/shared/utils/common-utils';


@Component({
    selector: 'app-datos-personales',
    templateUrl: './datos-personales.component.html',
    styleUrls: ['./datos-personales.component.scss'],
    standalone: false
})
export class DatosPersonalesComponent {

  constructor(
    public detalleService: DetalleService,
    public translateService: TranslateService,
    public _dataLayerService: DataLayerService,
    public authService: AuthService
  ) { }

  get Birthday(){
    let birthday =  this.detalleService.detail.birthday;

    if(!birthday){
      return '';
    }

    let dateBirthday = dayjs(birthday, 'YYYY-MM-DD');
    let numberMonth = dateBirthday.format('M');
    let day   = dateBirthday.format('D');

    let result = ''
    this.translateService.get('month.' + numberMonth, {}).subscribe((e) => {

      let params = {
        day: day,
        month:e
      }

      this.translateService.get('home.bubbles.datosPersonales.dateBirthday', params).subscribe((m) => {
        result = m;
      });
      
    });
    return result;
  }

  get code(){
    return this.detalleService.detail.code;
  }

  get sponsorName(){
    return this.detalleService.detail.sponsorName
  }

  get sponsorCode(){
    return this.detalleService.detail.sponsorCode
  }

  get address(){
    return this.detalleService.detail.address
  }

  sendEventContactarWhatsApp($event:Event){
    $event.preventDefault();
    if (  (this.authService.getUserCode() != this.detalleService.detail.sponsorCode) && !this.authService.isStaff()){
    this._dataLayerService.logEventCardWhts("event_click_whatsapp", "Contactar_Whatsapp"
    , this.detalleService.detail.sponsorMobile, this.detalleService.detail.sponsorName
    , "/Datos_Personales"
    ,this.detalleService.detail.sponsorCode);

    this.getWhatsAppMessage();
    }
  }

  async getWhatsAppMessage() {

    if (this.authService.getUserCode() == this.detalleService.detail.sponsorCode){
      return;
    }

    if (this.authService.isStaff()){
      return;
    }

    let whatAppText=""
    let params = {
      name: this.detalleService.detail.sponsorName
    }
    let requestDataPost = this.translateService.get('home.bubbles.datosPersonales.whatsAppText', params);
    let post: any = await firstValueFrom(requestDataPost); 

    whatAppText+= post;

    let url = StorageKeys.getWhatAppLink(this.detalleService.detail.sponsorMobile, whatAppText);

    if(url){
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
      window.URL.revokeObjectURL(url);
      link.remove();
    }
  }

  open(){
    let contentPage:any= this._dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
    let flagCampaign= this.detalleService.selectedCampaign.flagCampaign  
    this._dataLayerService.logEventBubble("event_click_desplegable","Datos_personales",contentPage,this.detalleService.codigo,this.detalleService.name,flagCampaign)
   }

  openGoogleMap($event: Event){

    $event.preventDefault();

    let contentPage:any= this._dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
    this._dataLayerService.logEventSeeMap(
      "event_click_ver_mapa", 
      "Ver_Mapa",
      contentPage,  
      this.code,
      this.detalleService.name, 
      );

    let address = this.detalleService.detail.address;
    let lat = this.detalleService.detail.latitude;
    let lon = this.detalleService.detail.longitude;

    if (address != null || address != undefined)
    address = address.replaceAll(' ','+');

    let latlon = lat  + "%2C" + lon;
    
    if( (navigator.platform.indexOf("iPhone") != -1) 
    || (navigator.platform.indexOf("iPod") != -1)
    || (navigator.platform.indexOf("iPad") != -1)){
      if ((lat == null && lon == null) || (lat == 0 && lon == 0))
        window.open("maps://www.google.com/maps/search/?api=1&query=" + address);
      else
        window.open("maps://www.google.com/maps/search/?api=1&query=" + latlon);
    }
    else{
      if ((lat == null && lon == null) || (lat == 0 && lon == 0))
        window.open("https://www.google.com/maps/search/?api=1&query=" + address);
      else
        window.open("https://www.google.com/maps/search/?api=1&query=" + latlon);
    }
  }

}
