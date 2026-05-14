import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PreguntasFrecuentesRoutingModule } from './preguntas-frecuentes-routing.module';
import { PreguntasFrecuentesComponent } from './pages/preguntas-frecuentes/preguntas-frecuentes.component';

import { PreguntasFrecuentesContentBoComponent } from './componets/bo/preguntas-frecuentes-content-bo/preguntas-frecuentes-content-bo.component';
import { PreguntasFrecuentesContentCoComponent } from './componets/co/preguntas-frecuentes-content-co/preguntas-frecuentes-content-co.component';
import { PreguntasFrecuentesContentPeComponent } from './componets/pe/preguntas-frecuentes-content-pe/preguntas-frecuentes-content-pe.component';
import { PreguntasFrecuentesContentEcComponent } from './componets/ec/preguntas-frecuentes-content-ec/preguntas-frecuentes-content-ec.component';
import { PreguntasFrecuentesContentCorpComponent } from './componets/corp/preguntas-frecuentes-content-corp/preguntas-frecuentes-content-corp.component';
import { NgxTranslateModule } from '../translate/translate.module';
import { FormsModule } from '@angular/forms';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    PreguntasFrecuentesComponent,
    PreguntasFrecuentesContentBoComponent,
    PreguntasFrecuentesContentCoComponent,
    PreguntasFrecuentesContentPeComponent,
    PreguntasFrecuentesContentEcComponent,
    PreguntasFrecuentesContentCorpComponent
  ],
  imports: [
    CommonModule,
    PreguntasFrecuentesRoutingModule,
    NgxTranslateModule.forChild(),
    FormsModule,
    NgbAccordionModule,
  ]
})
export class PreguntasFrecuentesModule { }
