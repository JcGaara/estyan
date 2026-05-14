
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ApplicationInsightsService } from 'src/app/shared/services/application-insights.service';

@Component({
    selector: 'app-clear-session',
    templateUrl: './clear-session.component.html',
    styleUrls: ['./clear-session.component.scss'],
    standalone: false
})
export class ClearSessionComponent implements OnInit {

    constructor(

        private router: Router,
        private applicationInsightsService: ApplicationInsightsService,

    ) {
    }

    ngOnInit() {

        const sessionId = this.applicationInsightsService.getSessionId();
        this.applicationInsightsService.logTrackTrace({ message: `Ingreso a pagina clear session - ${window.performance.now()} - ${sessionId}` });
        const LOGIN_TYPE = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE);
        localStorage.clear();
        sessionStorage.clear();
        this.deleteAllCookies();

        if (LOGIN_TYPE == StorageKeys.LOGIN_TYPE_GGP) {
            this.router.navigate(['/login']);
        } else if (LOGIN_TYPE == StorageKeys.LOGIN_TYPE_STAFF_ENTRA_ID) {
            this.router.navigate(['/login-staff']);
        } else if (LOGIN_TYPE == StorageKeys.LOGIN_TYPE_B2C) {
            this.router.navigate(['/id']);
        } else {
            this.router.navigate(['/selector-paises']);
        }
    }

    deleteAllCookies() {
        const cookies = document.cookie.split(";");

        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i];
            const eqPos = cookie.indexOf("=");
            const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
        }
    }
}
