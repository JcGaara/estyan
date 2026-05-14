import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';

/*export function HttpLoaderFactory(http: HttpClient) {
  const sufijo = environments.production ? '.json': `.json?cb=${new Date().getTime()}`;
  return new TranslateHttpLoader(http, './assets/i18n/', sufijo);
}*/
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http,
    './assets/i18n/',
    '.json?cb=' + new Date().getTime());
}
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
  ],
  exports: [TranslateModule],
})
export class NgxTranslateModule { 
  static forChild() {
    return {
      ngModule: NgxTranslateModule,
      imports: [
        TranslateModule.forChild({
          extend: true
        })
      ],
      exports: [
        TranslateModule.forChild({
          extend: true
        })      ]
    };
  }
}