import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SelectorPaisesRoutingModule } from './selector-paises-routing.module';
import { CountrySelectorComponent } from './pages/country-selector/country-selector.component';
import { LayoutModule } from '../layout/layout.module';

@NgModule({
  declarations: [
    CountrySelectorComponent
  ],
  imports: [
    CommonModule,
    SelectorPaisesRoutingModule,
    LayoutModule
  ]
})
export class SelectorPaisesModule { }
