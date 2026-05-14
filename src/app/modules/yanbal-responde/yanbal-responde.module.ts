import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { YanbalRespondeRoutingModule } from './yanbal-responde-routing.module';
import { YanbalRespondeComponent } from './pages/yanbal-responde/yanbal-responde.component';
import { YanbalRespondeContentCoComponent } from './componets/co/yanbal-responde-content-co/yanbal-responde-content-co.component';
import { YanbalRespondeContentPeComponent } from './componets/pe/yanbal-responde-content-pe/yanbal-responde-content-pe.component';
import { YanbalRespondeContentBoComponent } from './componets/bo/yanbal-responde-content-bo/yanbal-responde-content-bo.component';
import { YanbalRespondeContentEcComponent } from './componets/ec/yanbal-responde-content-ec/yanbal-responde-content-ec.component';


@NgModule({
  declarations: [
    YanbalRespondeComponent,
    YanbalRespondeContentCoComponent,
    YanbalRespondeContentPeComponent,
    YanbalRespondeContentBoComponent,
    YanbalRespondeContentEcComponent
  ],
  imports: [
    CommonModule,
    YanbalRespondeRoutingModule
  ]
})
export class YanbalRespondeModule { }
