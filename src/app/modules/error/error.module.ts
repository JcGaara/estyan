import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from '../custom-forms/custom-forms.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxTranslateModule } from '../translate/translate.module';
import { ErrorComponent } from './pages/error.component';
import { ErrorRoutingModule } from './error-routing.module';
import { LayoutModule } from '../layout/layout.module';


@NgModule({ declarations: [
        ErrorComponent
    ], imports: [CommonModule,
        ErrorRoutingModule,
        ReactiveFormsModule,
        CustomFormsModule,
        FormsModule,
        NgxTranslateModule.forChild(),
        LayoutModule], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class ErrorModule { }
