import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ErrorComponent } from './pages/error.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { DeniedComponent } from './denied/denied.component';

const routes: Routes = [
  {
    path:'',
    canActivate: [NavigationGuardService],
    component:ErrorComponent
  },
  {
    path:'denied',    
    canActivate: [NavigationGuardService],
    component:DeniedComponent
  },
  {
    path:':code_http',    
    canActivate: [NavigationGuardService],
    component:ErrorComponent
  },
  {
    path:':code_http/:code_error',    
    canActivate: [NavigationGuardService],
    component:ErrorComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ErrorRoutingModule { }
