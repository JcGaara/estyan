import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LegalesComponent } from './pages/legales/legales.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';

const routes: Routes = [{ path: '',canActivate: [NavigationGuardService], component: LegalesComponent, data: { animationState: 'Two' } }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LegalesRoutingModule { }

