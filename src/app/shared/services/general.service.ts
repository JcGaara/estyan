import { Injectable } from '@angular/core';

import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

import { AppConfig } from '../../app.config'

@Injectable({
  providedIn: 'root'
})
export class GeneralService {

  public toggleCards: any = false;
  public showToggle: any = false;

  constructor(public appConfig: AppConfig,) { }


  getCountryCode(): any {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || LocalStorageService.GetLocalStorageWithExpire(StorageKeys.GEOLOCATION_COUNTRY_CODE) || "";
    //const countryCode = "gt"
    return countryCode?.toLowerCase();
  }


  isAndinoCountry() {
    let obj = this.getCountryCode() && (this.appConfig.getConfig().countriesPolicy.find((z: { andino: any; value: any }) => z.value == this.getCountryCode())?.andino ?? false);
    return obj;
  }

}
