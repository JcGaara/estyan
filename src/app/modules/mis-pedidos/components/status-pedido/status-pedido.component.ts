import { Component, Input } from '@angular/core';
import dayjs from 'dayjs';

@Component({
    selector: 'app-status-pedido',
    templateUrl: './status-pedido.component.html',
    styleUrls: ['./status-pedido.component.scss'],
    standalone: false
})
export class StatusPedidoComponent {

  @Input() status:any= {}
  
  get statuDate(){
    let dateStr  = dayjs(this.status.order_status_date).format("DD/MM/YYYY");
    return dateStr
  }

  get statuTime(){
    let timeStr =  dayjs(this.status.order_status_date).format("hh:mm a");
     return timeStr
  }
}
