import { HttpBackend, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environments } from 'src/environments/environment';
import { CryptoUtiles } from './shared/utils/crypto';


@Injectable({
  providedIn: 'root',
})
export class AppConfig {

  public config: any;
  private http: HttpClient;
  private msalInstance: any | null = null;

  constructor(readonly httpHandler: HttpBackend) {
    this.http = new HttpClient(httpHandler);
  }

  public getConfig(): any {

    return this.config;
  }

  public setMsalInstance(instance: any): void {
    this.msalInstance = instance;
  }

  public getMsalInstance(): any | null {
    return this.msalInstance;
  }

  public countriesPolicy(countryCode: string): any {
    let obj = this.config.countriesPolicy.find((z: { value: any; }) => z.value == countryCode.toLowerCase());
    return obj
  }

  public getPrivacyPolicyUrl(countryCode: string): string {
    let obj = this.config.countriesPolicy.find((z: { value: any; }) => z.value == countryCode.toLowerCase());
    if (obj && obj.privacyPolicyUrl) {
      return obj.privacyPolicyUrl;
    }
    return '';
  }

  public getCookiesPolicyUrl(countryCode: string): string {
    let obj = this.config.countriesPolicy.find((z: { value: any; }) => z.value == countryCode.toLowerCase());
    if (obj && obj.cookiesPolicyUrl) {
      return obj.cookiesPolicyUrl;
    }
    return '';
  }

  public getTermsOfServiceUrl(countryCode: string): string {
    let obj = this.config.countriesPolicy.find((z: { value: any; }) => z.value == countryCode.toLowerCase());
    if (obj && obj.termsOfServiceUrl) {
      return obj.termsOfServiceUrl;
    }
    return '';
  }



  public getHost():any{
    return environments.host;
  }

  public wait(ms: number) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("Done waiting");
        resolve(ms)
      }, ms)
    })
  }

  /**
   * This method:
   *   a) Loads "env.json" to get the current working environment (e.g.: 'production', 'development')
   *   b) Loads "config.[env].json" to get all env's variables (e.g.: 'config.development.json')
   */
  public load(): Promise<boolean> {
    return new Promise<boolean>(async (resolve, reject) => {

      /*const header = new HttpHeaders({
        "Cache-Control": "no-cache",
        "Pragma": "no-cache"
      });*/

      let nameConfigFile = '';
      if(environments.obfuscate) nameConfigFile = '-ofuscated';
      if(environments.nameConfigFile!='') nameConfigFile += '.'+environments.nameConfigFile;

        this.http.get('./assets/env/config'+nameConfigFile+'.json').pipe(map(result => result))
        .subscribe(data => {
          if(environments.obfuscate){
            this.config = this.decryptObjectValues(data);
          }else{
            this.config = data;
          }
          resolve(true);
        },
        (error) => {
          reject(error);
        });



    });
  }

  private decryptObjectValues(obj: any): any {
    // Recorrer cada clave-valor del objeto
    for (let key in obj) {
        if (typeof obj[key] === 'object') {
            // Si el valor es un objeto o un array, recursivamente desencriptar sus valores
            if (Array.isArray(obj[key])) {
                // Si es un array, desencriptar cada elemento del array
                obj[key] = obj[key].map((element: any) => {
                    if (typeof element === 'string') {
                        return CryptoUtiles.desencriptarAES(element);
                    } else if (typeof element === 'object') {
                        return this.decryptObjectValues(element);
                    } else {
                        return element;
                    }
                });
            } else {
                // Si es un objeto, llamar recursivamente a la función
                obj[key] = this.decryptObjectValues(obj[key]);
            }
        } else if (typeof obj[key] === 'string') {
            // Si el valor es una cadena, desencriptarlo
            obj[key] = CryptoUtiles.desencriptarAES(obj[key]).toString();
        }
    }
    return obj;
  }

}
