

import { NgModule } from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { PerfilEditComponent } from './pages/perfil-edit/perfil-edit.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { PerfilEditAddressComponent } from './pages/perfil-edit-address/perfil-edit-address.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { PerfilEditCellphoneComponent } from './pages/perfil-edit-cellphone/perfil-edit-cellphone.component';
import { RecomendanteEditComponent } from './pages/recomendante-edit/recomendante-edit.component';
const routes: Routes = [
{
  path: '',
  canActivate: [NavigationGuardService],
  component: PerfilComponent,
  data: { animationState: 'One' }
},
{
  path: 'editar',
  canActivate: [NavigationGuardService],
  component: PerfilEditComponent,
  data: { animationState: 'Two' },
},
{
  path: 'editar-direccion',
  canActivate: [NavigationGuardService],
  component: PerfilEditAddressComponent,
  data: { animationState: 'Two' }, 
},
{
  path: 'editar-celular',
  canActivate: [NavigationGuardService],
  component: PerfilEditCellphoneComponent,
  data: { animationState: 'Two' }, 
},
{
  path: 'editar-recomendante',
  canActivate: [NavigationGuardService],
  component: RecomendanteEditComponent,
  data: { animationState: 'Two' }, 
}
]

@NgModule({ declarations: [],
    exports: [RouterModule], imports: [RouterModule.forChild(routes)], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class PerfilRoutingModule { }
