import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { LegalesRoutingModule } from './legales-routing.module';
import { LegalesComponent } from './pages/legales/legales.component';
import { LegalesContentCorpComponent } from './componets/corp/legales-content-corp/legales-content-corp.component';

@NgModule({
  declarations: [
    LegalesComponent,
    LegalesContentCorpComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    LegalesRoutingModule
  ]
})
export class LegalesModule { }
