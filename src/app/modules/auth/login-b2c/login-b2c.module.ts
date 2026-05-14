import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginB2cRoutingModule } from './login-b2c-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from '../../custom-forms/custom-forms.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxTranslateModule } from '../../translate/translate.module';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { LayoutModule } from '../../layout/layout.module';
import { AuthService } from '../auth.service';
import { CookieService } from '../cookie.service';
import { AuthModule } from '../auth.module';
import { LoginAzureB2cIdComponent } from './pages/login-azure-b2c-id/login-azure-b2c-id.component';

@NgModule({ declarations: [
        LoginAzureB2cIdComponent
    ], imports: [CommonModule,
        LoginB2cRoutingModule,
        ReactiveFormsModule,
        CustomFormsModule,
        FormsModule,
        NgxTranslateModule.forChild(),
        CarouselModule,
        LayoutModule,
        AuthModule], providers: [
        AuthService,
        CookieService,
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class LoginB2cModule { }
