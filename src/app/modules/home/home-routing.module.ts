import { HomeComponent } from './pages/home/home.component';
import { ReactivarComponent } from './pages/reactivar/reactivar.component';
import { DeudaPorVencerComponent } from './pages/deuda-por-vencer/deuda-por-vencer.component';
import { ViewRetenerComponent } from './pages/view-retener/view-retener.component';
import { ActivasComponent } from './pages/activas/activas.component';
import { DeudaVencidaComponent } from './pages/deuda-vencida/deuda-vencida.component';
import { SinPrimerPedidoComponent } from './pages/sin-primer-pedido/sin-primer-pedido.component';
import { ViewFenixComponent } from './pages/view-fenix/view-fenix.component';
import { ViewInicioGanadorComponent } from './pages/view-inicio-ganador/view-inicio-ganador.component';
import { MejoraTuImComponent } from './pages/mejora-tu-im/mejora-tu-im.component';
import { NgModule } from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { DetalleConsultorasComponent } from '../consultoras/pages/detalle-consultoras/detalle-consultoras.component';
import { FenixDetalleConsultorasComponent } from '../consultoras/pages/fenix-detalle-consultoras/fenix-detalle-consultoras.component';
import { InicioGanadorInformativoComponent } from './pages/inicio-ganador-informativo/inicio-ganador-informativo.component';
import { AuthGuardService as AuthGuard } from '../auth/auth-guard.service';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { CelebracionesComponent } from './pages/celebraciones/celebraciones.component';
const routes: Routes = [
{path:'',
  component:HomeComponent,
  data: { animationState: 'One' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'reactivar',
  component:ReactivarComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'deudas',
  component:DeudaPorVencerComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'retener',
  component:ViewRetenerComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'activas',
  component:ActivasComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'deuda-vencida',
  component:DeudaVencidaComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'sin-primer-pedido',
  component:SinPrimerPedidoComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'fenix',
  component:ViewFenixComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'incorporable',
  component:ViewFenixComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'inicio-ganador',
  component:ViewInicioGanadorComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'mejora-tu-im',
  component:MejoraTuImComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'fenix/detalle/:code',
  component:FenixDetalleConsultorasComponent,
  data: { animationState: 'Three', from: 'cards' ,cardName:"fenix" },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'incorporable/detalle/:code',
  component:FenixDetalleConsultorasComponent,
  data: { animationState: 'Three', from: 'cards',cardName:"fenix" },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:':cardname/detalle/:code',
  component:DetalleConsultorasComponent,
  data: { animationState: 'Three', from: 'cards' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'inicio-ganador-informativo',
  component:InicioGanadorInformativoComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{path:'celebraciones',
  component:CelebracionesComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
]

@NgModule({

  imports: [
    RouterModule.forChild(routes)
  ],
  exports:[RouterModule]
})
export class HomeRoutingModule { }
