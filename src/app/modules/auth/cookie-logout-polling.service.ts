import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { CookieService } from './cookie.service';

@Injectable({
    providedIn: 'root',
})
export class CookieLogoutPollingService {
    private intervalId: any;

    constructor(public auth: AuthService, public cookieService: CookieService) {
    }

    // Iniciar sondeo para detectar cambios en la cookie
    startCookiePolling(interval = 500) {
        const cookieName = 'SharedLogoutB2CMaya';
        this.intervalId = setInterval(() => this.checkCookieChange(cookieName), interval);
    }

    // Parar el sondeo
    stopCookiePolling() {
        clearInterval(this.intervalId);
    }

    // Verificar si la cookie ha sido creada
    private checkCookieChange(cookieName: string) {
        const cookieValue = this.cookieService.getCookieValue(cookieName);

        if (cookieValue) {
            this.cookieService.deleteCookie(cookieName);
        }
        this.stopCookiePolling();
    }
}
