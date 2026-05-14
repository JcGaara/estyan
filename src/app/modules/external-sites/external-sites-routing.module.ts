
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { ExternalComponent } from './pages/external/external.component';


const routes: Routes = [
  {
    path: ':code',    
    canActivate: [NavigationGuardService],
    component: ExternalComponent
  },
  {
    path: 'materiales/:type',    
    canActivate: [NavigationGuardService],
    component: ExternalComponent
  },
  {
    path: 'entrega/:ordercode/:deliverydate',    
    canActivate: [NavigationGuardService],
    component: ExternalComponent
  },
  {
    path: 'detalle/:ordercode',    
    canActivate: [NavigationGuardService],
    component: ExternalComponent
  }
]

@NgModule({

  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class ExternalSitesRoutingModule { }