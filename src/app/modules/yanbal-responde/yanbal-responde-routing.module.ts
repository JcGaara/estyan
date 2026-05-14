import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { YanbalRespondeComponent } from './pages/yanbal-responde/yanbal-responde.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';

const routes: Routes = [{ path: '',canActivate:[NavigationGuardService], component: YanbalRespondeComponent, data: { animationState: 'Two' } }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class YanbalRespondeRoutingModule { }
