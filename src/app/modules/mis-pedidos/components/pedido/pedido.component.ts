import { Component, Input, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ReporteDePedidosService } from '../../services/reporte-de-pedidos.service';

@Component({
    selector: 'app-pedido',
    templateUrl: './pedido.component.html',
    styleUrls: ['./pedido.component.scss'],
    standalone: false
})
export class PedidoComponent implements OnInit {
  @Input() order: any ={}
  @Input() isCollapsed= true
  isAssistant: Boolean = false;
   
  orderStatuses=[
    {
      name:"En Preparación",
      codes:["OrderConfirmed","InPreparation","ShipmentPrinted","InvoicePrinted","Shipped","ReturnReplaced"]
    },
    {
      name:"En Ruta",
      codes:["ZFIN_CARGA","ZSALIDA_DC","ZO_LLEGO_CX","ZO_IN_TRANSFER"	]
    },
    {
      name:"En Proceso",
      codes:["ZFIN_CARGA","ZSALIDA_DC","ZO_LLEGO_CX","ZO_IN_TRANSFER"	]
    },
    {
      name:"En Ruta",
      codes:["ZO_DEJA_XD","ZO_REGISTRA_VISITA","ZO_RETORNA_CD","ZO_RETORNA_OC","ZO_RETORNA_XD","Z_E_INESPERADO"	]
    },
    {
      name:"Entregado ",
      codes:["ZENTREGA_EFECTIVA","CreditNoteCreated","ReturnReceived	Entregado" 	]
    }
  ]

	
  constructor(
    public translate: TranslateService,
    public reporteDePedidosService: ReporteDePedidosService,
    public appConfig: AppConfig,
    private authService:AuthService,

  ) { }

  async ngOnInit() { 
    this.isAssistant = this.authService.isAssistant;
   }

   get showOrderDetailButton(){
    // Se aplica condicion por mantenimeinto en Peru 30/01/2026
    return this.authService.getCountryCode() != 'pe';
   }

  getOrderStatus(statusCode:any){
   return this.order.order_status.filter((status:any)=>{
              return status.order_status_code==statusCode
    } )
  }

  get deliveryDate(){
    let dateStr  = dayjs(this.order.delivery_day).format("DD/MM/YYYY");
    return dateStr
  }

  get showCheckEvidence(){
    

    /*
    try {
      let countryCode = this.authService.getCountryCode().toUpperCase();
      return this.appConfig.getConfig().linkCheckEvidence[countryCode] || false;
    } catch (error) {
      return false;
    }
      */

    let validCountry : Boolean = false;
    let validEntregado : Boolean = false;

    validEntregado = this.order.order_status.some((status:any)=>{
              return status.order_status_name.toUpperCase()=="ENTREGADO" && status.is_completed==true
    } );


    let countryCode = this.authService.getCountryCode().toUpperCase();
    validCountry = this.appConfig.getConfig().linkCheckEvidence[countryCode] || false;

    if(validEntregado && validCountry)
    {
      return true;
    }else{
      return false;
    }


  }

  async goToEvidence($event: Event){
 
  } 

  evidenceURL(orderCode:any,deliveryDate:any){
      return  `/external/entrega/${orderCode}/${deliveryDate}`;
  }

  detailrOrderUrl(orderCode:any){
    return `/external/detalle/${orderCode}`;
  }

}
