import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpRequestInterceptor } from 'src/app/shared/interceptors/http-request.interceptor';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgxTranslateModule } from '../translate/translate.module';
import { ModalConfirmarPasePedidosComponent } from './components/modal-confirmar-pase-pedidos/modal-confirmar-pase-pedidos.component';
import { SeccionSeguridadComponent } from './components/seccion-seguridad/seccion-seguridad.component';
import { PerfilEditComponent } from './pages/perfil-edit/perfil-edit.component';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { PerfilRoutingModule } from './perfil-routing.module';

import { FormsModule } from '@angular/forms'; // Importa FormsModule
import { ViewAddressComponent } from './components/view-address/view-address.component';
import { ViewPhonesComponent } from './components/view-phones/view-phones.component';
import { ViewProfileComponent } from './components/view-profile/view-profile.component';
import { BankingInformationComponent } from './components/banking-information/banking-information.component';
import { PerfilEditAddressComponent } from './pages/perfil-edit-address/perfil-edit-address.component';
import { PerfilEditCellphoneComponent } from './pages/perfil-edit-cellphone/perfil-edit-cellphone.component';
import { RecomendanteEditComponent } from './pages/recomendante-edit/recomendante-edit.component';
import { ToastsContainer } from "src/app/modules/layout/components/toast/toasts.containers.component";
import { ModalRecomendanteComponent } from './components/modal-recomendante/modal-recomendante.component';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [PerfilComponent, SeccionSeguridadComponent,ViewAddressComponent,PerfilEditComponent,PerfilEditAddressComponent,PerfilEditCellphoneComponent,ModalConfirmarPasePedidosComponent,ViewProfileComponent,ViewPhonesComponent,BankingInformationComponent, RecomendanteEditComponent, ModalRecomendanteComponent],
  imports: [
    ReactiveFormsModule,
    CommonModule,
    SharedModule,
    PerfilRoutingModule,
    NgxTranslateModule.forChild(),
    FormsModule,
    ToastsContainer,
    NgbNavModule
],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpRequestInterceptor,
      multi: true
    }
  ],
  exports:[ViewProfileComponent,ViewAddressComponent,PerfilEditAddressComponent,PerfilEditCellphoneComponent,BankingInformationComponent,RecomendanteEditComponent,ModalRecomendanteComponent]
})
export class PerfilModule {}
