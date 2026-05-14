import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeguimientoComponent } from './pages/seguimiento/seguimiento.component';
import { SeguimientoRoutingModule } from './seguimiento-routing.module';
import { ModalMetaComponent } from './components/modal-meta/modal-meta.component';
import { NgxTranslateModule }  from '../translate/translate.module' 
import { CarouselModule } from 'ngx-owl-carousel-o';
import { SharedModule } from 'src/app/shared/shared.module';
import { PublicSaleBarComponent } from './components/public-sale-bar/public-sale-bar.component';
import { NgbModalModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalIndiceComponent } from './components/modal-indice/modal-indice.component';
import { ModalCuadranteComponent } from './components/modal-cuadrante/modal-cuadrante.component';
import { IncorporaYGanaComponent } from './pages/incorpora-y-gana/incorpora-y-gana.component';
import { ModalMrmComponent } from './components/modal-mrm/modal-mrm.component';
import { ModalInteresesComponent } from './components/modal-intereses/modal-intereses.component';
import { IncorporaYGanaBoletinComponent } from './pages/incorpora-y-gana-boletin/incorpora-y-gana-boletin.component';
import { IncorporaYGanaBoletinMediosPagoComponent } from './pages/incorpora-y-gana-boletin-medios-pago/incorpora-y-gana-boletin-medios-pago.component';
import { ModalDreamComponent } from './components/modal-dream/modal-dream.component';
import { FormsModule } from '@angular/forms';
import { ModalSolicitCreditStatusComponent } from './components/modal-solicit-credit-status/modal-solicit-credit-status.component';
import { ModalDetalleDeudaComponent } from './components/modal-detalle-deuda/modal-detalle-deuda.component';
import { LayoutSidebarComponent } from 'src/app/shared/standalone/layout-sidebar/layout-sidebar.component';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { DreamparComponent } from "src/app/shared/standalone/dreampar/dreampar.component";
import { DreamparMobileComponent } from "src/app/shared/standalone/dreampar-mobile/dreampar-mobile.component";
import { ListadoDeudasComponent } from '../consultoras/pages/listado-deudas/listado-deudas.component';

@NgModule({
  declarations: [
    SeguimientoComponent,
    ModalMetaComponent,
    ModalIndiceComponent,
    ModalCuadranteComponent,
    PublicSaleBarComponent,
    IncorporaYGanaComponent,
    IncorporaYGanaBoletinComponent,
    IncorporaYGanaBoletinMediosPagoComponent,
    ModalMrmComponent,
    ModalInteresesComponent,
    ModalDreamComponent,
    ModalSolicitCreditStatusComponent,
    ModalDetalleDeudaComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    SeguimientoRoutingModule,
    NgxTranslateModule.forChild(),
    CarouselModule,
    NgbModalModule,
    FormsModule,
    NgbNavModule,
    LayoutSidebarComponent,
    IconComponent,
    DreamparComponent,
    DreamparMobileComponent,
    ListadoDeudasComponent,
]
})
export class SeguimientoModule { }
