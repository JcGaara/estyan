import { Component, ElementRef, Input } from '@angular/core';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { DecimalPipe } from '@angular/common';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';


@Component({
    selector: 'app-seguimiento-general',
    templateUrl: './seguimiento-general.component.html',
    styleUrls: ['./seguimiento-general.component.scss'],
    standalone: false
})
export class SeguimientoGeneralComponent {

  @Input() simboloMoneda: string = 'S/';
  @Input() montoVentaPersonal : number = 0;
  @Input() periodoVentaPersonal: string = 'C7';
  @Input() diferenciaVentaPersonal : number = 0;

  @Input() cantidadInactivas: string = '1';
  @Input() periodoInactivo: string = 'C4 2023';

  @Input() montoDeudaPersonal : number = 0;
  @Input() vencimientoDeudaPersonal: string = '';
  @Input() listaDeudaPersonal: any ='';

  @Input() rank: number = 0;
  @Input() statusRank: number = 0;
  @Input() campaign: string = '';

  public tagComponent : string = "";
  public urlredirect : string = "";

  constructor(public detalleService:DetalleService, 
    public authService: AuthService,
    public homeService: HomeService,
    public decimalPipe: DecimalPipe,
    public dataLayerService: DataLayerService,
    public element: ElementRef,
    private parametersService: ParametersService,
    ){
      const parameters: any = this.parametersService.parameters || [];
      const nameComponent : any = element.nativeElement.tagName;
      let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key==nameComponent.toUpperCase())[0];
      if(item){
        this.urlredirect = item.valueString;
        this.tagComponent = item.valueString2;
      }
    }

  get hasDebts(){
    if(this.detalleService.debts.debts  && this.detalleService.debts.debts.length){
      return true
    }
    return false
  }

  get deltaPV(){
   let diff = this.detalleService.detail.lastPV - this.detalleService.detail.pv;
   let round=  this.decimalPipe.transform(Math.abs(diff), '1.2-2',this.getLocaleID())
   return round  
  }

  get descripcionPV(){
    let result=""
    let diff = this.detalleService.detail.pv - this.detalleService.detail.lastPV 
    if(diff>0){
      result='home.bubbles.ventaPersonal.description.sup'
    }
    if(diff<0){
      result='home.bubbles.ventaPersonal.description.inf'
    }
    if(diff==0){
      result='home.bubbles.ventaPersonal.description.equ'
    }
    
    return result 
  }

  get showFollowUpProfit(){
    return this.detalleService.detail.profit!=null;
  }
  getLocaleID(){
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-'+countryCode.toUpperCase();
} 

  open(){
   let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
   let flagCampaign= this.detalleService.selectedCampaign.flagCampaign 
   
   this.dataLayerService.logEventBubble("event_click_desplegable","Seguimiento_general",contentPage,this.detalleService.codigo,this.detalleService.name,flagCampaign)
  }

  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

}
