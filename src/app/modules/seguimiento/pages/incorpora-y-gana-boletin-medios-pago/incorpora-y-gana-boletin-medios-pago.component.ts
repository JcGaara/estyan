import { Component, HostListener, OnInit } from '@angular/core';
import { SeguimientoService } from '../../services/seguimiento.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { TranslateService } from '@ngx-translate/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { BackService } from 'src/app/shared/services/back.service';
import { IncorporaYGanaService } from '../../services/incorpora-y-gana.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';

@Component({
    selector: 'app-incorpora-y-gana-boletin-medios-pago',
    templateUrl: './incorpora-y-gana-boletin-medios-pago.component.html',
    styleUrls: ['./incorpora-y-gana-boletin-medios-pago.component.scss'],
    standalone: false
})

export class IncorporaYGanaBoletinMediosPagoComponent  implements OnInit{

  public parameters = {
    Earnings_MAX_IG: '',
    PublicSalesTargetPPED: '',
    EarningsPPED: '',
    EarningsRET2: '',
    EarningsRET3: '',
    countryCode: '',
    year: '',
    campaign: '',
    currencySymbol: ''
  }

  constructor(
    public authService: AuthService,
    public seguimientoService: SeguimientoService,
    public dataLayerService: DataLayerService,
    public homeService: HomeService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public incorporaYGanaService: IncorporaYGanaService,
    public backService: BackService,
    public profileService: ProfileService,
  ) {}

  async ngOnInit() {
    console.log('incorpora y gana boletin - medios de pago - ngOnInit');
    this.homeService.step = 0;

    this.backService.showBack = true;
  }

  isStickyActive = false;

  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      this.isStickyActive = window.scrollY >= triggerPosition;
    }
  }
  onBack() {
    this.backService.back();
  }


  ngOnDestroy() {
  }

}
