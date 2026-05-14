import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReporteDePedidosComponent } from './pages/reporte-de-pedidos/reporte-de-pedidos.component';
import { NgxTranslateModule } from '../translate/translate.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { MisPedidosRoutingModule } from './mis-pedidos-routing.module';
import { PedidosComponent } from './components/pedidos/pedidos.component';
import { PedidoComponent } from './components/pedido/pedido.component';
import { StatusPedidoComponent } from './components/status-pedido/status-pedido.component';
import { NgbAccordionModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';



@NgModule({
  declarations: [
    ReporteDePedidosComponent,
    PedidosComponent,
    PedidoComponent,
    StatusPedidoComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    NgxTranslateModule.forChild(),
    MisPedidosRoutingModule,
    NgbNavModule,
    NgbAccordionModule
  ]
})
export class MisPedidosModule { }
