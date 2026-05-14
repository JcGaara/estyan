import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
// import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { BackService } from 'src/app/shared/services/back.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { CardTypes } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';

@Component({
    selector: 'app-view-fenix',
    templateUrl: './view-fenix.component.html',
    styleUrls: ['./view-fenix.component.scss'],
    standalone: false
})
export class ViewFenixComponent {
  CardTypes = CardTypes;
  isStickyActive = false;
  private routerSubscription: Subscription | undefined;
  constructor(
    public homeService: HomeService,
    public personalGroupService: GrupoPersonalService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService,
    private router: Router,
    private dataLayerService: DataLayerService

    
  ) {

    this.backService.showBack = true;

  }


  @HostListener('window:scroll')
  checkScroll() {

   
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      this.isStickyActive = window.scrollY >= triggerPosition;
    }
  }
  ngOnInit(){

    if(!this.routerSubscription){
      this.routerSubscription = this.router.events.subscribe((event: any) => {
        this.dataLayerService.logEventPage("content_view", this.router.url, "Inicio | Incorporable");
      });
      }

    this.homeService.searchTerm = "";
    this.homeService.getDataNoFirstOrder();
    
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  onBack() {
    this.backService.back();
  }
}
