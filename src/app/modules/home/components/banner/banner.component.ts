import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subject, Subscription } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ApplicationCodes, BannerTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';
import { CONSTANT_NAVIGATION } from 'src/app/shared/utils/constant-navigation';

@Component({
    selector: 'app-banner',
    templateUrl: './banner.component.html',
    styleUrls: ['./banner.component.scss'],
    standalone: false
})
export class BannerComponent implements OnInit, OnDestroy {

  @Input() typeBanner: string = '';

  private lastUpdateSubscription: Subscription | undefined;
  
  //public urlYanbalGrown: string = '';
  public bannerConfigListResult: any[] = [];
  public bannerShowIndex: boolean = false;
  BannerTypes = BannerTypes;
  private unsubscribe$ = new Subject<void>();
  applicationCodes =ApplicationCodes;

  constructor(
    public profileService: ProfileService,
    public lastUpdateService: LastUpdateService,
    public homeService: HomeService,
    public personalGroupService: GrupoPersonalService,
    public appConfig: AppConfig,
    public authService: AuthService,
    public translate: TranslateService,
    public parametersService: ParametersService,
    public deniedNavigationUserService: DeniedNavigationUserService
  ) {
    
  }


  async ngOnInit() {   
  }

  get bannerCompleteShow() {
    return this.showBanner;
  }

  get fillBannerList() {
    
    //let key = false;
    let arrayFiltered = [];
    for (let item of this.bannerConfigList) {
      //if (key) break;
      let result = this.showCardsByItem(item);
      //console.log(`${item.key} -> ${result}`);
      if (result) {
        arrayFiltered.push(item);
        //key = true;
      }
    }

    return arrayFiltered;
  }

  get bannerChooseGrow() {
    if (this.parametersService.parameters) {
      if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_ELC).length > 0) {
        return this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_ELC)[0]
      }
    }

    return null
  }


  ngOnDestroy(): void {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }
  }


  get showBanner() {

    if (this.parametersService.parameters) {
      if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER).length > 0) {
        return true
      }
    }

    return false
  }




   get bannerConfigList() {
    let listBanner= []
    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER).length > 0) {
      
      listBanner = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER && x.key == this.typeBanner)
      listBanner = listBanner.sort((a: any, b: any) => a.value - b.value);

      if(listBanner.some((x: any)=>x.key == BannerTypes.BANNER_KEY_INICIO_GANANDOR)){
        this.deniedNavigationUserService.updateRoleNavigationConfig('inicio', CONSTANT_NAVIGATION.INICIO.GANADOR_INFORMATIVO);
      }
      return listBanner
    }
    return []
  }

  get urlYanbalGrown() {

    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.find((x: any) => x.key == StorageKeys.PARAMETER_CONF_BANNER_CY)) {
      return this.parametersService.parameters.find((x: any) => x.key == StorageKeys.PARAMETER_CONF_BANNER_CY)?.valueString
    }

    return ""

  }

  showIncorporateWin() {

    try {
      return (parseInt(this.profileService.userData.Rank) < 70
        && this.profileService.userData.hasDaughters);

    } catch (error) {
      return false;
    }
  }

  showWinningStart() {
    try {
      return this.homeService.winningStartBanner !== null;

    } catch (error) {
      return false;
    }
  }

  showYanbalGrown() {
    try {
      const rank = parseInt(this.profileService.userData.Rank);
      return rank >= 10 && rank < 70;

    } catch (error) {
      return false;
    }
  }

  showEligeCrecer(item: any){
    return item.valueBoolean
  }

  showCardsByItem(item: any) {
    switch (item.key) {
      case BannerTypes.BANNER_KEY_ELIGE_CRECER:
        return this.showEligeCrecer(item);
      case BannerTypes.BANNER_KEY_INCORPORA_Y_GANA:
        return this.showIncorporateWin();
      case BannerTypes.BANNER_KEY_CRECE_CON_YANBAL:
        return this.showYanbalGrown();
      case BannerTypes.BANNER_KEY_INICIO_GANANDOR:
        return this.showWinningStart();
    }
    return false;
  }

  getText(item: any) {
    let nameKey = "home.banner." + item.key + ".text"
    return nameKey
  }

  getUrl(res: any) {

    if (res == "{urlReplace}") {
      return res.replace("{urlReplace}", this.urlYanbalGrown.trim());
    } else {
      //angular route
      return res
    }

  }


  isExternal(res: any) {
    if (res == "{urlReplace}") {
      return true
    } else {
      return false
    }

  }

  getIcon(item: any) {
    let nameKey = "home.banner." + item.key + ".icon"
    return nameKey
  }

  productURL(data: any) {

    const countryCode = this.authService.getCountryCode();
    const year = this.homeService?.getCampaignYear() || '';
    const campaign = this.homeService?.getCampaign()?.padStart(2, '0') || '';

    return this.homeService.getImageProductLink(countryCode, year, campaign, data);
  }


  reemplazarImagen(event: any) { event.target.src = '../../../../../assets/v2/images/no-imagen.svg'; }

}
