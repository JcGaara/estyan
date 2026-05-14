import { Injectable } from '@angular/core';
import { CryptoUtiles } from '../utils/crypto';
import { StorageKeys } from '../utils/Constantes';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  private static readonly EXPIRATION_KEY_SUFFIX = '_exp'; // Sufijo para la clave de expiración
  private static readonly ONE_DAY_IN_MS = 24 * 60 * 60 * 1000; // 1 día en milisegundos
  public static readonly ONE_WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000; // 1 semana en milisegundos
  public static readonly FIVE_MINUTES_IN_MS = 5 * 60 * 1000; // 5 minutos en milisegundos
  public static readonly ONE_MINUTES_IN_MS = 1 * 60 * 1000; // 1 minuto en milisegundos

  constructor() { }

  public static GetLocalStorage(key: string): string {
    try {
      let encrypt = localStorage.getItem(key);
      if (encrypt) {
        return CryptoUtiles.desencriptarAES(encrypt!);
      }
    } catch (e: any) {
      localStorage.removeItem(key);
      return '';
    }
    return '';
  }

  public static SetLocalStorage(key: string, value: string): void {
    let encrypt = CryptoUtiles.encriptarAES(value!);
    localStorage.setItem(key, encrypt);
  }

  // Método para almacenar un valor en el localStorage con vigencia de 1 día
  public static SetLocalStorageWithExpire(key: string, value: string, expirationTime: number = this.ONE_DAY_IN_MS): void {
    const encrypt = CryptoUtiles.encriptarAES(value);
    const expiration = Date.now() + expirationTime; // Fecha de expiración en milisegundos desde ahora

    localStorage.setItem(key, encrypt);
    localStorage.setItem(key + this.EXPIRATION_KEY_SUFFIX, expiration.toString()); // Guardar la expiración
  }

  // Método para obtener un valor del localStorage con verificación de expiración
  public static GetLocalStorageWithExpire(key: string): string {
    try {
      const encrypt = localStorage.getItem(key);
      const expiration = localStorage.getItem(key + this.EXPIRATION_KEY_SUFFIX);

      if (expiration && Date.now() > parseInt(expiration)) {
        // El valor ha expirado, removerlo
        this.RemoveLocalStorage(key);
        return '';
      }

      if (encrypt) {
        return CryptoUtiles.desencriptarAES(encrypt);
      }
    } catch (e: any) {
      localStorage.removeItem(key);
      return '';
    }

    return '';
  }

  public static RemoveLocalStorage(key: string): void {
    localStorage.removeItem(key);
    localStorage.removeItem(key + this.EXPIRATION_KEY_SUFFIX); // Remover la expiración también
  }

  public static RemoveAll(): void {
    const preserveKeys = new Set<string>([
      StorageKeys.LOGIN_TYPE,
      StorageKeys.COUNTRY_CODE,
      StorageKeys.COUNTRY_CODE_STAFF,
      StorageKeys.COUNTRY_CODE_ASSIST,
      StorageKeys.PROFILE_MOBILE_PHONE_COUNTRY,
      StorageKeys.GEOLOCATION_COUNTRY_CODE,
      StorageKeys.GEOLOCATION_COUNTRY_CODE + this.EXPIRATION_KEY_SUFFIX,
      StorageKeys.GP_MODAL_INTRODUCCION,
      StorageKeys.ONBOARDING,
      StorageKeys.ONBOARDING_DATA,
      StorageKeys.LOGOUT_STATUS
    ]);

    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && !preserveKeys.has(key)) {
        keysToRemove.push(key);
      }
    }

    for (const key of keysToRemove) {
      if (key !== 'appVersion') {
        localStorage.removeItem(key);
        if (!key.endsWith(this.EXPIRATION_KEY_SUFFIX)) {
          localStorage.removeItem(key + this.EXPIRATION_KEY_SUFFIX);
        }
      }
    }
  }

  // Método para verificar si un valor ha expirado
  public static IsExpired(key: string): boolean {
    const expiration = localStorage.getItem(key + this.EXPIRATION_KEY_SUFFIX);
    if (expiration) {
      return Date.now() > parseInt(expiration);
    }
    return false;
  }
}
