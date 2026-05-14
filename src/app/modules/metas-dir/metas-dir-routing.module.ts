import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CampanhaActualComponent } from './presentation/pages/campanha-actual/campanha-actual.component';
import { DataComponent } from './presentation/pages/data/data.component';

const routes: Routes = [
  {
    path: '',
    component: CampanhaActualComponent,
    data: { animationState: 'One' },
    // canActivate: [AuthGuard,NavigationGuard]
  },
    {
    path: 'data',
    component: DataComponent,
    data: { animationState: 'One' },
    // canActivate: [AuthGuard,NavigationGuard]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MetasDirRoutingModule { }
