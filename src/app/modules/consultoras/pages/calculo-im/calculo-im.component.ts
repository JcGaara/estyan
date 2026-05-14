import { Component, HostListener } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { BackService } from 'src/app/shared/services/back.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';


@Component({
    selector: 'app-calculo-im',
    templateUrl: './calculo-im.component.html',
    styleUrls: ['./calculo-im.component.scss'],
    standalone: false
})
export class CalculoImComponent {

  isStickyActive = false;

  maxImSano: string = "";
  minImContralado: string = "";
  maxImControlado: string = "";
  minImAlto: string = "";
  maxImAlto: string = "";
  minImNoCobro: string = "";
  maxImNoCobro: string = "";
  campaign = ""

  constructor(
    public homeService: HomeService,
    public dataLayerService: DataLayerService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService,
    public profileService: ProfileService,
    public authService: AuthService,
    public personalGroupService: GrupoPersonalService,
    public detalleService: DetalleService,
    public parametersService: ParametersService
  ) {

  }

  async ngOnInit() {
    this.backService.showBack = true;
    console.log('get parametros desde calculo de interes');
    this.getParameters();
    if (sessionStorage.getItem("campaign") != null) {
      this.campaign = sessionStorage.getItem("campaign") || "";
    }
  }

  getParameters() {

    const parameters: any = this.parametersService.parameters || [];

    //const prefijoParameter = this.profileService.userData.Rank >= 70 ? 'IM_DIR': 'IM';
    const prefijoParameter = 'IM_DIR';//Se desactivo el parametro de CEM puesto q no viene datos de ODS

    let im1 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_1');
    let im2 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_2');
    let im3 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_3');
    let im4 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_4');

    if (im1) {
      this.maxImSano = im1.valueString.split("-")[1];
    }

    if (im2) {
      this.minImContralado = im2.valueString.split("-")[0];
      this.maxImControlado = im2.valueString.split("-")[1];
    }

    if (im3) {
      this.minImAlto = im3.valueString.split("-")[0];
      this.maxImAlto = im3.valueString.split("-")[1];
    }

    if (im4) {
      this.minImNoCobro = im4.valueString.split("-")[0];
      this.maxImNoCobro = im4.valueString.split("-")[1];
    }

  }

  get currentNumberFormat() {
    let format = '1.1-1'
    if (this.authService.getCountryCode().toLowerCase() === 'gt') {
      format = '1.2-2';
    }
    return format;
  }

  onBack() {
    this.backService.back();
  }

  @HostListener('window:scroll')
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
