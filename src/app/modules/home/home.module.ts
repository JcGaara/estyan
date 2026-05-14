import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './pages/home/home.component';
import { HomeRoutingModule } from './home-routing.module';
import { NgxTranslateModule } from '../translate/translate.module';
import { MenuCardsComponent } from './components/menu-cards/menu-cards.component';
import { RemindersComponent } from './components/reminders/reminders.component';
import { GreetingComponent } from './components/greeting/greeting.component';
import { IconoRemindersComponent } from '../../shared/components/cards/components/icono-reminders/icono-reminders.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReactivarComponent } from './pages/reactivar/reactivar.component';
import { DeudaPorVencerComponent } from './pages/deuda-por-vencer/deuda-por-vencer.component';
import { ViewRetenerComponent } from './pages/view-retener/view-retener.component';
import { ActivasComponent } from './pages/activas/activas.component';
import { DeudaVencidaComponent } from './pages/deuda-vencida/deuda-vencida.component';
import { SinPrimerPedidoComponent } from './pages/sin-primer-pedido/sin-primer-pedido.component';
import { ViewInicioGanadorComponent } from './pages/view-inicio-ganador/view-inicio-ganador.component';
import { ViewFenixComponent } from './pages/view-fenix/view-fenix.component';
import { MejoraTuImComponent } from './pages/mejora-tu-im/mejora-tu-im.component';
import { PremiosGanamasComponent } from './components/premios-ganamas/premios-ganamas.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ListaPremiosComponent } from './components/lista-premios/lista-premios.component';
import { BannerComponent } from './components/banner/banner.component';
import { InicioGanadorInformativoComponent } from './pages/inicio-ganador-informativo/inicio-ganador-informativo.component';
import { MaterialesCampanhaComponent } from './components/materiales-campanha/materiales-campanha.component';
import { MaterialCampanhalComponent } from './components/material-campanhal/material-campanhal.component';
import { AnunciosComponent } from './components/anuncios/anuncios.component';

import { FormsModule } from '@angular/forms';
import { BannerCarouselComponent } from './components/banner-carousel/banner-carousel.component';
import { IndicadoresComponent } from './components/indicadores/indicadores.component';
import { IndicadoresItemComponent } from './components/indicadores-item/indicadores-item.component';

import { CelebracionesComponent } from './pages/celebraciones/celebraciones.component';
import { QuickLinksComponent } from './components/quick-links/quick-links.component';
import { HeaderHomeComponent } from './components/header-home/header-home.component';
import { GrupoPersonalComponent } from './components/grupo-personal/grupo-personal.component';
import { ModalDetallePremiosGanamasComponent } from './components/modal-detalle-premios-ganamas/modal-detalle-premios-ganamas.component';
import { HomeFooterComponent } from './components/home-footer/home-footer.component';
import { LayoutModule } from "src/app/modules/layout/layout.module";
import { MaterialCampanhalCardLeaderComponent } from './components/material-campanhal-card-leader/material-campanhal-card-leader.component';
import { MaterialCampanhalCardIncorporateComponent } from './components/material-campanhal-card-incorporate/material-campanhal-card-incorporate.component';
import { PremiosGanamasModalComponent } from './components/premios-ganamas-modal/premios-ganamas-modal.component';
import { ModalReporteBplanNodisponibleComponent } from './components/modal-reporte-bplan-nodisponible/modal-reporte-bplan-nodisponible.component';
import { ModalReporteBplanDisponibleComponent } from './components/modal-reporte-bplan-disponible/modal-reporte-bplan-disponible.component';
import { NgbNavModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    
    HomeComponent,
        IndicadoresComponent,
        IndicadoresItemComponent,
         MenuCardsComponent,
         RemindersComponent,
         GreetingComponent,
         IconoRemindersComponent,
         ReactivarComponent,
         DeudaPorVencerComponent,
         ViewRetenerComponent,
         ActivasComponent,
         DeudaVencidaComponent,
         SinPrimerPedidoComponent,
         ViewInicioGanadorComponent,
         ViewFenixComponent,
         MejoraTuImComponent,
         PremiosGanamasComponent,
         ListaPremiosComponent,
         BannerComponent,
         InicioGanadorInformativoComponent,
         MaterialesCampanhaComponent,
         MaterialCampanhalComponent,
         AnunciosComponent,
         BannerCarouselComponent,
         QuickLinksComponent,
         HeaderHomeComponent,
         GrupoPersonalComponent,
         CelebracionesComponent,
         ModalDetallePremiosGanamasComponent,
         MaterialCampanhalCardLeaderComponent,
         MaterialCampanhalCardIncorporateComponent,
         PremiosGanamasModalComponent,
         ModalReporteBplanNodisponibleComponent,
         ModalReporteBplanDisponibleComponent
        ],
  imports: [
    HomeFooterComponent,
    CommonModule,
    SharedModule,
    HomeRoutingModule,
    NgxTranslateModule.forChild(),
    CarouselModule,
    FormsModule,
    LayoutModule,
    NgbNavModule,
    NgbTooltipModule
]
})
export class HomeModule { 


  
}
