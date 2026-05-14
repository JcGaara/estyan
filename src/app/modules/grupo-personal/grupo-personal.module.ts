import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  NgxTranslateModule }  from '../translate/translate.module' 
import { GrupoPersonalRoutingModule } from './grupo-personal-routing.module';
import { GrupoPersonalComponent } from './pages/grupo-personal/grupo-personal.component';
import { FiltrosComponent } from './components/filtros/filtros.component';
import { SearchFilterPipe } from './pipes/search-filter.pipe';
import { FormsModule } from '@angular/forms';
import { OrdenamientoComponent } from './components/ordenamiento/ordenamiento.component';
import { NgbCollapseModule, NgbAccordionModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { LeyendaComponent } from './pages/leyenda/leyenda.component';
import { ReportesComponent } from './pages/reportes/reportes.component';
import { SelectReportComponent } from './pages/reportes/select-report/select-report.component';

import { SharedModule } from 'src/app/shared/shared.module';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    GrupoPersonalComponent, 
    FiltrosComponent, 
    SearchFilterPipe, 
    OrdenamientoComponent,
    LeyendaComponent,
    ReportesComponent,
    SelectReportComponent,
  ],
  imports: [
    CommonModule,
    GrupoPersonalRoutingModule,
    NgxTranslateModule.forChild(),
    FormsModule,
    NgbNavModule,
    NgbCollapseModule,
    NgbAccordionModule,
    SharedModule,
    RouterModule,
    NgbTooltipModule
  ],exports: [
    SelectReportComponent
  ]
})
export class GrupoPersonalModule { }
