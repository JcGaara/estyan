import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HiddeLoaderService } from 'src/app/shared/services/hidde-loader-banner';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { BANNER_TYPES, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { BannerCarouseCompleteService } from 'src/app/shared/services/banner-carousel-complete.service';

@Component({
    selector: 'app-banner-carousel',
    templateUrl: './banner-carousel.component.html',
    styleUrls: ['./banner-carousel.component.scss'],
    standalone: false
})
export class BannerCarouselComponent implements OnInit, OnDestroy {

  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();
  isDesktop = false;
  
  options: OwlOptions={};

  optionsDesktop: OwlOptions = {}

  
  constructor(public homeService: HomeService,
    public lastUpdateService: LastUpdateService,
    public appConfig: AppConfig,
    public translate: TranslateService,
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService,  
    public hiddeLoaderService:HiddeLoaderService,
    public parametersService: ParametersService,
    public profileService: ProfileService,
    private bannerCarouseCompleteService: BannerCarouseCompleteService
  ) {
  }

    ngOnInit() {
      this.checkScreenSize();
      this.homeService.winningStartBannerComplete = false;

      this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {

        let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.WINNINGSTART_BANNER) || "{}";
        if (res.lastUpdateChange || jsonData == "{}") {
        
          this.homeService.getWinningStartBannerBackend();
        } else {
          this.homeService.getWinningStartBannerLocalStorage();
          this.homeService.winningStartBannerComplete = true;
        }

        let jsonDataCarousel = LocalStorageService.GetLocalStorageWithExpire(StorageKeys.CAROUSEL_BANNER) || "{}";
       
        if (res.lastUpdateChange || jsonDataCarousel == "{}" || !Array.isArray(jsonDataCarousel) || jsonDataCarousel.length === 0) {
        
          await this.homeService.getCarouselBannerBackend();
        } else {
          this.homeService.getCarouselBannerLocalStorage();
          this.homeService.winningStartBannerComplete = true;
        }       
     
      });

      this.bannerCarouseCompleteService.sharedVariable$.subscribe(({ BANNER_TYPES_SECTION, IS_COMPLETE }) => {
        if (BANNER_TYPES_SECTION == BANNER_TYPES.BANNER) {
          this.obtenerParametrosBannerCarousel();
        }
        if (BANNER_TYPES_SECTION == BANNER_TYPES.WINNINGSTART) {
          this.obtenerParametrosBannerCarousel();
        }
      });
  }

  ngOnDestroy(): void {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }
  }

  async obtenerParametrosBannerCarousel() {
    if (this.parametersService.parameters.length==0) {
      await this.parametersService.loadDataParameters();
    }  
     
     
    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL).length > 0) {

      this.setInitializeOptions();
      this.setIntializeOptionsDesktop();
      const parameter_carousel_loop = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL && x.key == 'LOOP')?.valueBoolean;
      const parameter_carousel_autoplay = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL && x.key == 'AUTOPLAY')?.valueBoolean;
      const parameter_carousel_autoplay_timeout = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL && x.key == 'AUTOPLAY')?.value;

      this.options.loop = parameter_carousel_loop;
      this.options.autoplay = parameter_carousel_autoplay;
      this.options.autoplayTimeout = parameter_carousel_autoplay_timeout;

      const size_carrousel=this.homeService.carouselBanner.length+this.homeService.fillBannerList.length;
      this.optionsDesktop.loop=false
      this.optionsDesktop.autoplay=false
      this.optionsDesktop.autoplayTimeout=0
      if(size_carrousel>4){
        this.optionsDesktop.loop = parameter_carousel_loop;
        this.optionsDesktop.autoplay = parameter_carousel_autoplay;
        this.optionsDesktop.autoplayTimeout = parameter_carousel_autoplay_timeout;
      }
    }
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  public getUrlImagen(slideItem: any):string{
    let url = '';
    if(this.isMobile){ // Si es móvil
      url = slideItem.imagen ?? slideItem.imagenDesktop;
    }else{ // Si es desktop
      url = slideItem.imagenDesktop ?? slideItem.imagen;
    }
    return url;
  }


  /*
  get bannerConfigList() {
    let listBanner= []
    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER).length > 0) {
      
      listBanner = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER)
      listBanner = listBanner.sort((a: any, b: any) => a.value - b.value);
      return listBanner
    }
    return []
  }

  get fillBannerList(): { key: string }[] {
    
    //let key = false;
    let arrayFiltered: { key: string }[] = [];
    //let arrayFiltered:  = [];
    for (let item of this.bannerConfigList) {
      //if (key) break;
      let result = this.showCardsByItem(item);
      //console.log(`CAROUSEL ${item.key} -> ${result}`);
      if (result) {
        arrayFiltered.push(item);
        //key = true;
      }
    }
   
    return arrayFiltered;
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
*/
setInitializeOptions(): void {
  this.options = {
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      nav: false,
      autoWidth: true,
      dotsData: true,
      dots: true,
      navSpeed: 700,
      margin: 16,
      autoHeight: false,
      autoplay: true,
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 1
        },
        740: {
          items: 1
        },
        940: {
          items:4
        }
      }
    }
  }

  setIntializeOptionsDesktop(): void {

    this.optionsDesktop = {
      loop: false,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      nav: false,
      autoWidth: true,
      dotsData: true,
      dots: true,
      navSpeed: 700,
      margin: 16,
      autoHeight: false,
      autoplay: true,
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 1
        },
        740: {
          items: 1
        },
        940: {
          items:4
        }
      },
   
    }
  

  }
  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.checkScreenSize(); // Recalcula la variable al redimensionar
  }

  checkScreenSize(): void {
    console.log("window.innerWidth",window.innerWidth);
    this.isDesktop = window.innerWidth >= 1024; // Calcula el estado
  }
}
