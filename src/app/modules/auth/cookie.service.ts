import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CookieService {

  constructor() {}

  // Obtener el valor de la cookie
  getCookieValue(cookieName: string): string | null {
    const cookies = document.cookie.split(';').find(cookie => cookie.trim().startsWith(`${cookieName}=`));
    return cookies ? cookies.split('=')[1] : null;
  }

  // Eliminar la cookie
  deleteCookie(cookieName: string) {
    const host = window.document.location.host;
    let dominio = host.toLowerCase();
    if (host.toLowerCase().includes('localhost')) {
        dominio = 'localhost';
    }

    document.cookie = `${cookieName}=; Max-Age=0; path=/; domain=${dominio}; SameSite=None; Secure`;
    console.log(`La cookie ${cookieName} ha sido eliminada.`);
  }
}
