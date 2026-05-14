import { Component, HostListener } from '@angular/core';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-indice-morosidad',
    templateUrl: './indice-morosidad.component.html',
    styleUrls: ['./indice-morosidad.component.scss'],
    standalone: false
})
export class IndiceMorosidadComponent {
  isStickyActive = false

  constructor(public lastUpdateService: LastUpdateService,public translate: TranslateService,){

  }

  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {

      const triggerPosition = scrollTrigger.getBoundingClientRect().top;


      if (window.scrollY > triggerPosition) {

        this.isStickyActive = true;

      } else {

        this.isStickyActive = false;
      }
    }
  }

}
