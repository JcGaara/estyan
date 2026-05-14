

import { GrupoPersonalComponent } from './pages/grupo-personal/grupo-personal.component'; 
import { NgModule } from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { LeyendaComponent } from './pages/leyenda/leyenda.component';
import { ReportesComponent } from './pages/reportes/reportes.component';
import { DetalleConsultorasComponent } from '../consultoras/pages/detalle-consultoras/detalle-consultoras.component';
import { AuthGuardService as AuthGuard } from '../auth/auth-guard.service';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';

const routes: Routes = [
{
  path:'',
  component:GrupoPersonalComponent,
  data: { animationState: 'One' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'detalle/:code',
  component:DetalleConsultorasComponent,
  data: { animationState: 'Two', from: 'grupo-personal' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'leyenda',
  component:LeyendaComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'reportes',
  component:ReportesComponent,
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
export class GrupoPersonalRoutingModule { }
