import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { CardModule } from '../../shared/components/card/card.module';
import { CampanhaActualComponent } from './campanha-actual.component';



@NgModule({
  declarations: [
    CampanhaActualComponent
  ],
  imports: [
    CommonModule,
    // CardModule,
  ]
})
export class CampanhaActualModule { }
