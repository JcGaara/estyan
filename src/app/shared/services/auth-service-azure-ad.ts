import { Injectable } from '@angular/core';
import { AuthConfigAzureAd } from '../models/auth-config-ad';
import { AppConfig } from 'src/app/app.config';
@Injectable({
    providedIn: 'root',
})
export class AuthServiceAzureAd {
    private config!: AuthConfigAzureAd;

    constructor(
        private appConfig: AppConfig
    ) {
        const configAzureAD = this.appConfig.getConfig().msalAzureAD.auth;
        this.initialize({
            ...configAzureAD,
            redirect_uri: window.location.origin, // Redirección después del login
            response_type: 'id_token', // Solicitamos el ID Token
            scope: 'openid profile email', // Scopes requeridos                
        } as AuthConfigAzureAd);
    }

    initialize(config: AuthConfigAzureAd): void {
        this.config = config;
    }

    // Redirige al usuario al servidor de autorización
    login(): void {
        const nonce = this.generateNonce();
        localStorage.setItem('auth_nonce', nonce); // Guarda el nonce para validarlo después

        const authUrl = `${this.config.authority}/oauth2/v2.0/authorize?` +
            `client_id=${this.config.client_id}&` +
            `redirect_uri=${encodeURIComponent(this.config.redirect_uri)}&` +
            `response_type=${this.config.response_type}&` +
            `scope=${this.config.scope}&` +
            `nonce=${this.generateNonce()}&` +
            `state=${this.generateState()}`;
        window.location.href = authUrl;


    }

    // Maneja el callback tras el login
    handleCallback(): { accessToken?: string; idToken?: string } {

        console.log(window.location.hash)
        const hash = window.location.hash.substring(1);
        const params = new URLSearchParams(hash);
        const accessToken = params.get('access_token');
        const idToken = params.get('id_token');

        if (!accessToken && !idToken) {
            return { accessToken: "", idToken: "" };
        }

        return { accessToken: accessToken || undefined, idToken: idToken || undefined };
    }

    logout(urlLogout: string): void {
        // Construir la URL de logout
        const logoutUrl = `${this.config.authority}/oauth2/v2.0/logout?` +
            `client_id=${this.config.client_id}&` +
            `post_logout_redirect_uri=${encodeURIComponent(urlLogout)}`;

        // Redirigir al usuario a la URL de logout
        window.location.href = logoutUrl;
    }


    private generateNonce(): string {
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
    }
    private generateState() {
        return Math.random().toString(36).substring(2, 15) +
            Math.random().toString(36).substring(2, 15);
    }

}
