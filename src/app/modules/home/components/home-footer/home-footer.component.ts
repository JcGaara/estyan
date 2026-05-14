import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';

@Component({
    selector: 'app-home-footer',
    imports: [CommonModule, RouterLink],
    templateUrl: './home-footer.component.html',
    styleUrls: ['./home-footer.component.scss'],
    standalone: true
})
export class HomeFooterComponent implements OnInit {
  companyText = "";
  identificador = "";
  privacyPolicyUrl = "";
  cookiesPolicyUrl = "";
  termsOfServiceUrl = "";


constructor(
  public authService: AuthService, 
  public appConfig : AppConfig
  ) {

}

 ngOnInit() {

  if (this.authService.isInLoginView) {
    let obj = this.appConfig.getConfig().countriesPolicy.find((z: { value: any; }) => z.value == 'corp');
    this.loadConfig(obj);
  }else{

    let obj = this.appConfig.getConfig().countriesPolicy.find((z: { value: any; }) => z.value == this.authService.getCountryCode().toLowerCase());
    this.loadConfig(obj);
  }
  

  }

  loadConfig(obj: any) {

    if(obj){
      this.companyText = obj.companyText;
      this.identificador = obj.identificador;
    }
    this.privacyPolicyUrl = this.appConfig.getPrivacyPolicyUrl(this.countryCode);
    this.cookiesPolicyUrl = this.appConfig.getCookiesPolicyUrl(this.countryCode);
    this.termsOfServiceUrl = this.appConfig.getTermsOfServiceUrl(this.countryCode);
 }
  
  ngOnDestroy() {
    
  }

  get countryCode(){
    return this.authService.getCountryCode().toUpperCase()
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }

}
