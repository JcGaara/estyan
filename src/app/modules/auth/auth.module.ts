import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from '../custom-forms/custom-forms.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxTranslateModule } from '../translate/translate.module';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { LayoutModule } from '../layout/layout.module';
import { LogoutComponent } from './pages/logout/logout.component';
import { ClearSessionComponent } from './pages/clear-session/clear-session.component';
import { OrderDecisionComponent } from './components/order-decision/order-decision.component';
import { TycComponent } from './components/tyc/tyc.component';
import { RouterModule } from '@angular/router';
import { AuthErrorComponent } from './pages/auth-error/auth-error.component';
import { IntroduccionComponent } from './components/introduccion/introduccion.component';
//import { ModalConfirmCountryComponent } from './components/modal-confirm-country/modal-confirm-country';
import { AuthRoutingModule } from './auth-routing.module';
import { AuthB2CErrorComponent } from './pages/auth-b2-c-error/auth-b2-c-error.component';
import { AuthB2CErrorTecComponent } from './pages/auth-b2-c-error-tec/auth-b2-c-error-tec.component';
@NgModule({
  declarations: [
        LogoutComponent,
        OrderDecisionComponent,
        ClearSessionComponent,
        TycComponent,
        AuthErrorComponent,
        AuthB2CErrorComponent,
        AuthB2CErrorTecComponent,
        IntroduccionComponent,
        //ModalConfirmCountryComponent
    ],
    exports: [
        LogoutComponent,
        OrderDecisionComponent,
        ClearSessionComponent,
        TycComponent,
        AuthErrorComponent,
        IntroduccionComponent,
        AuthB2CErrorComponent,
        AuthB2CErrorTecComponent
        //ModalConfirmCountryComponent
    ], imports: [CommonModule,
        ReactiveFormsModule,
        CustomFormsModule,
        FormsModule,
        NgxTranslateModule.forChild(),
        CarouselModule,
        LayoutModule,
        RouterModule,
        AuthRoutingModule], providers: [
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AuthModule { }
