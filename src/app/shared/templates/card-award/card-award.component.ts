import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';

@Component({
    selector: 'app-card-award',
    imports: [NgxTranslateModule, CommonModule],
    templateUrl: './card-award.component.html',
    styleUrls: ['./card-award.component.scss'],
    standalone: true
})
export class CardAwardComponent {
@Input() data:any={
    campaign: "202309",
    productCode: "91304",
    productDescription: "GAIA + DEMOSTRADOR C9 2023",
    levelAwardProduct: "1",
    flagCampaign: "previous",
    status: "won",
    awardType: "campaign",
    qualifyingCampaignNumber: 0,
    notAccumulative: false
}

constructor(public appConfig: AppConfig, public authService: AuthService, public homeService: HomeService){

}

get productURL(){

  const countryCode = this.authService.getCountryCode();
  this.homeService.getCurrentCampaignFromLocalStorage();

  //const year = this.homeService.currentcampaign?.year.toString() || '';
  //const campaign = this.homeService.currentcampaign?.campaign.toString().padStart(2, '0') || '';
  let year= this.data.campaign.substring(0,4);
  let campaign= this.data.campaign.substring(4,6);

  return this.homeService.getImageProductLink(countryCode, year, campaign, this.data.productCode);
}
}