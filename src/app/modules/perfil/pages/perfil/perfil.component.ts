import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { Subscription } from 'rxjs';
import { BackService } from 'src/app/shared/services/back.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ProfileBusStorage } from 'src/app/modules/layout/profile-bus-storage.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { Router } from '@angular/router';
@Component({
    selector: 'app-perfil',
    templateUrl: './perfil.component.html',
    styleUrls: ['./perfil.component.scss'],
    standalone: false
})
export class PerfilComponent  implements AfterViewInit, OnDestroy{
  active = 1;
  IS_LOADER=false;
  model:any;
  isStickyActive = false;
  isUserDir = false
  isEmployee = false;
  isAssistant: Boolean = false;
  isStaff = false;
  private lastUpdateSubscription: Subscription | undefined;
  private subscription: Subscription = new Subscription();
  private routerSubscription: Subscription | undefined;

  constructor(
    public homeService:  HomeService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService,
    public authService: AuthService,
    private dataLayerService: DataLayerService,
    private router: Router,
    
    private profileBusStorageService: ProfileBusStorage,
    private profileService:ProfileService
  ) {
    this._setInitialize();
  }

  ngAfterViewInit(){
    this.routerSubscription = this.router.events.subscribe((event: any) => {    
        this.dataLayerService.logEventPage("content_view", this.router.url, "Perfil");
    });
    
    this.profileBusStorageService.refresh();
  }

  ngOnDestroy() {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
    }
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    this.subscription.unsubscribe();
  }

  onBack() {
    this.backService.back();
  }

  _setInitialize(){
    // this.translate.setDefaultLang(this.authService.getCountryCode());
    // this.translate.use(this.authService.getCountryCode());
    this.IS_LOADER=true;
    this.model=null
    this.profileBusStorageService.datos$.subscribe((data: any) => {
      if (data && data.body) {
        const { body } = data;
        this.isUserDir = (this.profileService.userData.Rank >= 70 ? true : false);
        this.model = body.data;
        this.isEmployee = this.profileService.userData.isEmployee;
        
        this.isAssistant = this.authService.isAssistant;
        this.isStaff = this.authService.isStaff();
      }
      this.IS_LOADER = false;
    });
  }
}
