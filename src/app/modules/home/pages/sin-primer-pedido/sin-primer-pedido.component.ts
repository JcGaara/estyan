import { Component, HostListener } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { BackService } from 'src/app/shared/services/back.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { CardTypes } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';

@Component({
    selector: 'app-sin-primer-pedido',
    templateUrl: './sin-primer-pedido.component.html',
    styleUrls: ['./sin-primer-pedido.component.scss'],
    standalone: false
})
export class SinPrimerPedidoComponent {
  CardTypes = CardTypes;
  isStickyActive = false;

  constructor(
    public homeService: HomeService,
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService
    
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
    this.homeService.searchTerm = "";
    this.homeService.getDataPrimerosPedidos();
  }

  onBack() {
    this.backService.back();
  }
}
