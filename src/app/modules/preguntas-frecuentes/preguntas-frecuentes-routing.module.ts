import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PreguntasFrecuentesComponent } from './pages/preguntas-frecuentes/preguntas-frecuentes.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';

const routes: Routes = [{ path: '',canActivate: [NavigationGuardService], component: PreguntasFrecuentesComponent, data: { animationState: 'Two' } }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PreguntasFrecuentesRoutingModule { }
