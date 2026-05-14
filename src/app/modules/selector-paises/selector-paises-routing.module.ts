import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CountrySelectorComponent } from './pages/country-selector/country-selector.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
const routes: Routes = [
  {
    path:'',
    canActivate:[NavigationGuardService],
    component:CountrySelectorComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SelectorPaisesRoutingModule { }
