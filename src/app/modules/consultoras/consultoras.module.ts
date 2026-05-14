import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { SeguimientoModule } from '../seguimiento/seguimiento.module';
import { NgxTranslateModule } from '../translate/translate.module';
import { ConsultorasRoutingModule } from './consultoras-routing.module';
import { CalculoImComponent } from './pages/calculo-im/calculo-im.component';
import { DetalleConsultorasComponent } from './pages/detalle-consultoras/detalle-consultoras.component';
import { FenixDetalleConsultorasComponent } from './pages/fenix-detalle-consultoras/fenix-detalle-consultoras.component';
import { IndiceMorosidadComponent } from './pages/indice-morosidad/indice-morosidad.component';
import { LayoutSidebarComponent } from 'src/app/shared/standalone/layout-sidebar/layout-sidebar.component';
import { CardPersonalDataComponent } from './components/card-personal-data/card-personal-data.component';
import { SkeletonCampaingComponent } from 'src/app/shared/standalone/skeleton-campaing/skeleton-campaing.component';

@NgModule({
  declarations: [
    DetalleConsultorasComponent,
    CalculoImComponent,
    IndiceMorosidadComponent,
    FenixDetalleConsultorasComponent

  ],
  imports: [
    CommonModule,
    SharedModule,
    ConsultorasRoutingModule,
    NgxTranslateModule.forChild(),
    SeguimientoModule,
    LayoutSidebarComponent,
    CardPersonalDataComponent,
    SkeletonCampaingComponent
  ]
})
export class ConsultorasModule { }
