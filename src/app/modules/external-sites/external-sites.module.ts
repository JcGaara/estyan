import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExternalSitesRoutingModule } from './external-sites-routing.module';
import { DamComponent } from './pages/dam/dam.component';


@NgModule({
  declarations: [
    DamComponent
  ],
  imports: [
    CommonModule,
    ExternalSitesRoutingModule
  ]
})
export class ExternalSitesModule { }
