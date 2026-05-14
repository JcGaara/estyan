import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginRoutingModule } from './login-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from '../../custom-forms/custom-forms.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxTranslateModule } from '../../translate/translate.module';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { LayoutModule } from '../../layout/layout.module';
import { LoginComponent } from './pages/login/login.component';
import { AuthService } from '../auth.service';
import { CookieService } from '../cookie.service';
import { AuthModule } from '../auth.module';

@NgModule({ declarations: [
        LoginComponent
    ], imports: [CommonModule,
        LoginRoutingModule,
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
export class LoginModule { }
