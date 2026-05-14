import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeudaCampanaComponent } from './components/cards/deuda-campana/deuda-campana.component';
import { ControlaTuIMComponent } from './components/cards/controla-tu-im/controla-tu-im.component';
import { InactivasComponent } from './components/cards/inactivas/inactivas.component';
import { PrimerosPedidosComponent } from './components/cards/primeros-pedidos/primeros-pedidos.component';
import { RepitentesComponent } from './components/cards/repitentes/repitentes.component';
import { RetenerComponent } from './components/cards/retener/retener.component';
import { FenixComponent } from './components/cards/fenix/fenix.component';
import { SinPrimerPedidoComponent } from './components/cards/sin-primer-pedido/sin-primer-pedido.component';
import { InicioGanadorComponent } from './components/cards/inicio-ganador/inicio-ganador.component';
import { CampaniaInactivasComponent } from './components/bubbles/inactivas/inactivas.component';
import { BubbleGroupTemplateComponent } from './templates/bubble-group-template/bubble-group-template.component';
import { SeguimientoGeneralComponent } from './components/bubbles/seguimiento-general/seguimiento-general.component';
import { ConsultoraDetalleComponent } from './components/consultora-detalle/consultora-detalle.component';
import { CardSingleValueComponent } from './templates/card-single-value/card-single-value.component';
import { CardHeaderImageComponent } from './templates/card-header-image/card-header-image.component';
import { CardHeaderWhiteComponent } from './templates/card-header-white/card-header-white.component';

import { ActivasGrupoPersonalComponent } from './components/bubbles/activas-grupo-personal/activas-grupo-personal.component';
import { VentaGrupoPersonalComponent } from './components/bubbles/venta-grupo-personal/venta-grupo-personal.component';
import { DeudaActualComponent } from './components/bubbles/deuda-actual/deuda-actual.component';
import { PublicSaleBarLiteComponent } from './components/public-sale-bar-lite/public-sale-bar-lite.component';
import { PremiosDelGanamasComponent } from './components/bubbles/premios-del-ganamas/premios-del-ganamas.component';
import { GananciaComponent } from './components/bubbles/ganancia/ganancia.component';
import { DatosPersonalesComponent } from './components/bubbles/datos-personales/datos-personales.component';
import { DeudaActualPagosComponent } from './components/bubbles/deuda-actual/deuda-actual-pagos/deuda-actual-pagos.component';
import { DialogComponent } from './components/dialog/dialog.component';
import { SelectPlaceComponent } from './components/select-place/select-place.component';

import { SearchFieldCardsComponent } from './components/cards/search-field/search-field-cards.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SelectPlacev2Component } from './components/select-place-v2/select-place-v2.component';
import { DefaultValuePipe } from './pipes/default-value.pipe';
import { CalendarModalComponent } from './components/calendar-modal/calendar-modal.component';
import { NgbAccordionModule, NgbNavModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { CardMetaComponent } from "src/app/shared/standalone/card-meta/card-meta.component";
import { CardIndicatorsComponent } from "src/app/shared/standalone/card-indicators/card-indicators.component";
import { NgxTranslateModule } from '../modules/translate/translate.module';
import { SkeletonCampaingComponent } from './standalone/skeleton-campaing/skeleton-campaing.component';
import { CardProductiveComponent } from './standalone/card-productive/card-productive.component';
import { BadgeComponent } from "src/app/shared/standalone/badge/badge.component";
import { NotificationComponent } from "src/app/shared/standalone/notification/notification.component";
import { CreditoComponent } from '@components/bubbles/credito/credito.component';
import { IconComponent } from "src/app/shared/standalone/icon/icon.component";
import { ButtonRoundComponent } from "src/app/shared/standalone/button-round/button-round.component";
import { DebtsComponent } from "src/app/shared/standalone/debts/debts.component";
import { QuadrantComponent } from '@components/bubbles/quadrant/quadrant.component';
import { IndiceMorosidadComponent } from '@components/bubbles/indice-morocidad/indice-morosidad.component';

@NgModule({
  declarations: [
    SelectPlaceComponent,
    SelectPlacev2Component,
    DialogComponent,
    CalendarModalComponent,
    DeudaCampanaComponent,
    ControlaTuIMComponent,
    InactivasComponent,
    PrimerosPedidosComponent,
    RepitentesComponent,
    RetenerComponent,
    FenixComponent,
    SinPrimerPedidoComponent,
    InicioGanadorComponent,
    SeguimientoGeneralComponent,
    ConsultoraDetalleComponent,
    CardSingleValueComponent,
    CardHeaderImageComponent,
    CardHeaderWhiteComponent,
    ActivasGrupoPersonalComponent,
    DeudaActualComponent,
    VentaGrupoPersonalComponent,
    PublicSaleBarLiteComponent,
    DatosPersonalesComponent,
    DeudaActualPagosComponent,
    SearchFieldCardsComponent,
    DefaultValuePipe,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxTranslateModule.forChild(),
    NgbTooltipModule,
    NgbAccordionModule,
    NgbNavModule,
    CardMetaComponent,
    CardIndicatorsComponent,
    CardProductiveComponent,
    SkeletonCampaingComponent,
    BubbleGroupTemplateComponent,
    PremiosDelGanamasComponent,
    CreditoComponent,
    QuadrantComponent,
    GananciaComponent,
    IndiceMorosidadComponent,
    CampaniaInactivasComponent,
    BadgeComponent,
    NotificationComponent,
    IconComponent,
    ButtonRoundComponent,
    DebtsComponent
],
  exports: [
    DialogComponent,
    SelectPlaceComponent,
    SelectPlacev2Component,
    CalendarModalComponent,
    DeudaCampanaComponent,
    ControlaTuIMComponent,
    InactivasComponent,
    PrimerosPedidosComponent,
    RepitentesComponent,
    RetenerComponent,
    FenixComponent,
    SinPrimerPedidoComponent,
    InicioGanadorComponent,
    CampaniaInactivasComponent,
    SeguimientoGeneralComponent,
    ConsultoraDetalleComponent,
    ActivasGrupoPersonalComponent,
    DeudaActualComponent,
    VentaGrupoPersonalComponent,
    PublicSaleBarLiteComponent,
    DeudaActualPagosComponent,
    BubbleGroupTemplateComponent,
    SearchFieldCardsComponent,
    DefaultValuePipe,
  ]
})
export class SharedModule { }
