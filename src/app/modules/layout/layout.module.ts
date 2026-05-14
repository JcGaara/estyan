import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './components/layout/layout.component';

import { LayoutRoutingModule } from './layout-routing.module';
import { HeaderComponent } from './components/header/header.component';
import { NgxTranslateModule  } from '../translate/translate.module';
import { ToastsContainer } from './components/toast/toasts.containers.component';
import { MenuComponent } from './components/menu/menu.component';
import { MenuItemComponent } from './components/menu-item/menu-item.component';
import { HttpLoadingInterceptor } from 'src/app/shared/interceptors/http-loading.interceptor';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgbAccordionModule, NgbDropdownModule, NgbModalModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { FooterComponent } from './components/footer/footer.component';
import { LoaderComponent } from './components/loader/loader.component';
import { ModalWelcomeComponent } from './components/modal-welcome/modal-welcome.component';
import { ModalOnboardingComponent } from './components/modal-onboarding/modal-onboarding.component';

import { PerfilModule } from '../perfil/perfil.module';
import { ModalLogoutComponent } from './components/modal-logout/modal-logout.component';
import { ModalInactivityComponent } from './components/modal-inactivity/modal-inactivity.component';

@NgModule({ declarations: [
        LayoutComponent,
        HeaderComponent,
        MenuComponent,
        MenuItemComponent,
        FooterComponent,
        LoaderComponent,
        ModalWelcomeComponent,
        ModalOnboardingComponent,
        ModalInactivityComponent,
        ModalLogoutComponent
    ],
    exports: [
        FooterComponent
    ], imports: [CommonModule,
        LayoutRoutingModule,
        NgxTranslateModule.forChild(),
        ToastsContainer,
        PerfilModule,
        NgbNavModule,
        NgbDropdownModule,
        NgbAccordionModule,
        NgbModalModule,
        CarouselModule
    ],
    providers: [
        {
            provide: HTTP_INTERCEPTORS, useClass: HttpLoadingInterceptor, multi: true
        },
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class LayoutModule { }
