import { Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { NgbCarousel } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { GeneralService } from 'src/app/shared/services/general.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { HomeService } from './../../home.service';

@Component({
    selector: 'app-menu-cards',
    templateUrl: './menu-cards.component.html',
    styleUrls: ['./menu-cards.component.scss'],
    standalone: false
})
export class MenuCardsComponent implements OnChanges {
  dataInactiva: any = []

  @Input() inactives: number = 0;
  @Input() debtors: number = 0;
  @Input() firstorder: number = 0;
  @Input() repeating: number = 0;
  @Input() debtorsExpireTodayQty: number = 0;
  @Input() debtorsExpireWeekQty: number = 0;
  @Input() debtorsExpireCampaignQty: number = 0;
  @Input() inactiveRetainQty: number = 0;
  @Input() active: number = 0;
  @Input() debtorsExpiredCampaignQty: number = 0;
  @Input() fenixQty: number = 10;
  @Input() nofirstorderQty: number = 10;
  @Input() winningStartQty: number = 0;
  @Input() phoenixQty: number = 0;



  public lblInactives = "";
  public lblFirstorder = "";
  public lblinactiveRetainQty = "";
  public toggleCardsFinish = true;
  public isShowCardUrl=false;

  @ViewChild('ngcarouselcards', { static: true, read: NgbCarousel }) ngcarousel!: NgbCarousel;

  constructor(
    public translate: TranslateService,
    public authService: AuthService,
    public HomeService: HomeService,
    private elRef: ElementRef,
    public dataLayerService: DataLayerService,
    public generalService: GeneralService,
    public profileService: ProfileService,
    public personalGroupService: GrupoPersonalService,
    public parametersService: ParametersService
  ) {

   this.isShowCardUrl= this.authService.getCountryCode()=='mx'; 
    
  }


  ngOnInit() {

    this.HomeService.searchTerm = "";
    //if (this.HomeService.dataReminders.length == 0) {
    //  this.generalService.toggleCards = false;
      var items = this.elRef.nativeElement.querySelectorAll('.hide');
      items.forEach((item: any) => {
        item.style.display = 'block';
        item.classList.add("false");
      }
      )
    //}
  }
  get getPathPhoenix() {
    let pathPhoenix: string = "incorporable"
    if (this.authService.getCountryCode().toUpperCase() == "EC") {
      pathPhoenix = "fenix"
    }

    return pathPhoenix
  }
  
  get urlCardReport() {

    const parameters: any = this.parametersService.parameters || [];
    let url = parameters.find((param: any) => param.key === "RPT_DEUDAS" && param.group=="CONF_INTEGRACIONES");
    return url.valueString;
  }


  get isUserDir() {
    return (this.profileService.userData.Rank >= 70 ? true : false);
  }

  ngOnChanges(changes: SimpleChanges) {

    if (this.firstorder > 1) {
      this.lblFirstorder = "home.cards.firstorder.description.var1.plural";
    } else {
      this.lblFirstorder = "home.cards.firstorder.description.var1.singular";
    }

  }

  returnHome() {
    this.HomeService.step = 0

  }

  toggleCardsAction($event: Event) {
    $event.preventDefault();

    if (this.toggleCardsFinish) {
      this.toggleCardsFinish = false;
      var items = this.elRef.nativeElement.querySelectorAll('.hide');

      if (!this.generalService.toggleCards) {
        this.dataLayerService.logEvent("event_click_ver_mas_cards", "click_ver_mas_cards", "/inicio");
      }


      items.forEach((item: any) => {

        if (!this.generalService.toggleCards) {

          item.style.display = 'block';
          setTimeout(() => {
            item.classList.add("false");
            this.toggleCardsFinish = true;

          }, 20);

        } else {
          item.style.display = 'block';
          item.classList.remove("false");
          setTimeout(() => {
            item.style.display = 'none';
            item.removeAttribute('style');
            this.toggleCardsFinish = true;

          }, 500);

        }


      });

      this.generalService.toggleCards = !this.generalService.toggleCards;
    }
  }

}
