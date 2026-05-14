import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetalleConsultorasComponent } from './pages/detalle-consultoras/detalle-consultoras.component';
import { CalculoImComponent } from './pages/calculo-im/calculo-im.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';


const routes: Routes = [
  { 
    path:'detalle/:code',     
    canActivate: [NavigationGuardService],
    component:DetalleConsultorasComponent,
    data: { animationState: 'Two' }
  },
  { 
    path:'detalle/:code/:from', 
    canActivate: [NavigationGuardService],
    component:DetalleConsultorasComponent,
    data: { animationState: 'Two' }
  },
  { 
    path:'detalle/:code/:from/:cardName',
    canActivate: [NavigationGuardService], 
    component:DetalleConsultorasComponent,
    data: { animationState: 'Two' }
  },
  { 
    path:'calculo-im',
    canActivate: [NavigationGuardService], 
    component:CalculoImComponent,
    data: { animationState: 'Two' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsultorasRoutingModule { }
