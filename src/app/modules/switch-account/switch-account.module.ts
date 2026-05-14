import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SwitchAccountRoutingModule } from './switch-account-routing.module';
import { SwitchAccountComponent } from './pages/switch-account/switch-account.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from '../custom-forms/custom-forms.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxTranslateModule } from '../translate/translate.module';

@NgModule({ declarations: [
        SwitchAccountComponent
    ], imports: [CommonModule,
        SwitchAccountRoutingModule,
        ReactiveFormsModule,
        CustomFormsModule,
        FormsModule,
        NgxTranslateModule.forChild()], providers: [
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class SwitchAccountModule { }
