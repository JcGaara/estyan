import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactoRoutingModule } from './contacto-routing.module';

import { ContactanosComponent } from './pages/contactanos/contactanos.component';
import { ContactanosContentCorpComponent } from './componets/corp/contactanos-content-corp/contactanos-content-corp.component';
import { ContactanosContentEcComponent } from './componets/ec/contactanos-content-ec/contactanos-content-ec.component';
import { ContactanosContentBoComponent } from './componets/bo/contactanos-content-bo/contactanos-content-bo.component';
import { ContactanosContentCoComponent } from './componets/co/contactanos-content-co/contactanos-content-co.component';
import { ContactanosContentPeComponent } from './componets/pe/contactanos-content-pe/contactanos-content-pe.component';
import { ContactanosContentMxComponent } from './componets/mx/contactanos-content-mx/contactanos-content-mx.component';
import { ContactanosContentGtComponent } from './componets/gt/contactanos-content-gt/contactanos-content-gt.component';




@NgModule({
  declarations: [
    ContactanosComponent,
    ContactanosContentCorpComponent,
    ContactanosContentEcComponent,
    ContactanosContentBoComponent,
    ContactanosContentCoComponent,
    ContactanosContentPeComponent,
    ContactanosContentMxComponent,
    ContactanosContentGtComponent,

  ],
  imports: [
    CommonModule,
    ContactoRoutingModule
  ]
})
export class ContactoModule { }
