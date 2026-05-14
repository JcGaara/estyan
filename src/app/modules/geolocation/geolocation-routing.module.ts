import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeolocationComponent } from './pages/geolocation/geolocation.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';

const routes: Routes = [
  {
    path:'',    
    canActivate: [NavigationGuardService],
    component:GeolocationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GeolocationRoutingModule { }
