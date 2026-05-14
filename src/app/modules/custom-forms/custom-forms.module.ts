import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectImagesComponent } from './select-images/select-images.component';
import { NgxTranslateModule } from '../translate/translate.module';


@NgModule({
  declarations: [
    SelectImagesComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgxTranslateModule.forChild()
    ],
  exports: [SelectImagesComponent]
})
export class CustomFormsModule { }
