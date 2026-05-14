import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AppConfig } from 'src/app/app.config';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
// import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { Subscription } from 'rxjs';

declare function geotargetly_country_name(): string;
declare function geotargetly_country_code(): string;

@Component({
    selector: 'app-geolocation',
    templateUrl: './geolocation.component.html',
    styleUrls: ['./geolocation.component.scss'],
    standalone: false
})
export class GeolocationComponent implements OnInit, OnDestroy {

  countryName: string = '';
  countryCode: string = '';
  token: string = '';
  private routerSubscription: Subscription | undefined;

  constructor(
    private router: Router,
    private appConfig: AppConfig,
    // private utils: CommonUtils,
    private dataLayerService: DataLayerService
  ) { }

  ngOnInit(): void {
    console.log('GeolocationComponent init');

    if (!this.routerSubscription) {
      this.routerSubscription = this.router.events.subscribe((event: any) => {
        this.dataLayerService.logEventPage("content_view", this.router.url, "Geolocalización");
      });
    }


    const geolocation_enabled = this.appConfig.getConfig().geolocation.enabled;

    if (geolocation_enabled) {


      this.countryCode = LocalStorageService.GetLocalStorageWithExpire(StorageKeys.GEOLOCATION_COUNTRY_CODE);
      this.token = LocalStorageService.GetLocalStorage(StorageKeys.TOKEN);
      
      if(this.token){
        this.countryCode= this.token;
      }
      
      if (this.countryCode != '') {
        console.log("LocalStorage: " + this.countryCode);
        this.handleCountryRedirect();
      } else {
        this.loadGeolocationScript()
          .then(() => {
            this.countryName = geotargetly_country_name();
            this.countryCode = geotargetly_country_code();
            console.log('Geolocation obtained:', this.countryCode);

            LocalStorageService.SetLocalStorageWithExpire(StorageKeys.GEOLOCATION_COUNTRY_CODE, this.countryCode, LocalStorageService.ONE_WEEK_IN_MS);
            this.handleCountryRedirect();
          })
          .catch(error => {
            console.error('Error en la geolocalización:', error);
            this.router.navigate(['/selector-paises']);
          });
      }
    } else {
      this.router.navigate(['/login']);
    }
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }


  private loadGeolocationScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      // Timeout safety for iOS
      const timeout = setTimeout(() => {
        reject(new Error('Geolocation script load timed out'));
      }, 4000); // 4 segundos de timeout

      const handleSuccess = () => {
        clearTimeout(timeout);
        console.log('geotargetly_loaded called via global trap');
        resolve();
      };

      // Check if already loaded
      if ((window as any).geotargetly_did_load) {
        handleSuccess();
      } else {
        // Wait for callback from trap script
        (window as any).onGeotargetlyLoaded = () => {
          handleSuccess();
        };
      }
    });
  }



  private handleCountryRedirect(): void {

      if (this.token) {
       this.router.navigate(['/home']);
      }else{

    let objCountriesLogin = this.appConfig.getConfig().countriesLogin?.find((z: { value: any; }) => z.value == this.countryCode.toLowerCase());

    if (objCountriesLogin && objCountriesLogin.enabled && (objCountriesLogin.urlLogin !== '' || objCountriesLogin.urlLogin)) {
      if (objCountriesLogin.urlLogin.startsWith('http://') || objCountriesLogin.urlLogin.startsWith('https://')) {
        window.location.href = objCountriesLogin.urlLogin;
      } else {
        this.router.navigate([objCountriesLogin.urlLogin]);
      }
    } else {
      this.router.navigate(['/selector-paises']);
    }
  }
  }
}
