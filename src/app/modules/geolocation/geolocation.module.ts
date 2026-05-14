import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GeolocationRoutingModule } from './geolocation-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from '../custom-forms/custom-forms.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxTranslateModule } from '../translate/translate.module';
import { GeolocationComponent } from './pages/geolocation/geolocation.component';


@NgModule({ declarations: [
        GeolocationComponent
    ], imports: [CommonModule,
        GeolocationRoutingModule,
        ReactiveFormsModule,
        CustomFormsModule,
        FormsModule,
        NgxTranslateModule.forChild()], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class GeolocationModule { }
