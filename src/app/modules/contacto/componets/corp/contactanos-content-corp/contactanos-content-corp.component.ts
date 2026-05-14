import { Component } from '@angular/core';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { COMPONENT_REPORT, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ProfileService } from "../../../../layout/profile.service";
import { Location } from '@angular/common';

@Component({
    selector: 'app-contactanos-content-corp',
    templateUrl: './contactanos-content-corp.component.html',
    styleUrls: ['./contactanos-content-corp.component.scss'],
    standalone: false
})
export class ContactanosContentCorpComponent {

  privacyPolicyUrl = "";
  cookiesPolicyUrl = "";
  termsOfServiceUrl = "";
  numberPhoneContactUs = "";
  emailContactUs = "";
  numberPhoneChateemosContactUs = "";

  urlReporteCasos :string="";

  constructor(
    public authService: AuthService, 
    public appConfig : AppConfig,
    private parametersService: ParametersService,
    public profileService:ProfileService,
    private location: Location,
    ) {
  }

  ngOnInit() {

    
    this.privacyPolicyUrl = this.appConfig.getPrivacyPolicyUrl(this.countryCode);
    this.cookiesPolicyUrl = this.appConfig.getCookiesPolicyUrl(this.countryCode);
    this.termsOfServiceUrl = this.appConfig.getTermsOfServiceUrl(this.countryCode);
    this.numberPhoneContactUs = this.appConfig.countriesPolicy(this.countryCode).numberPhoneContactUs;
    this.emailContactUs = this.appConfig.countriesPolicy(this.countryCode).emailContactUs;
  }

  get countryCode(){
    return  this.authService.getCountryCode().toUpperCase()
  }

  get getWhatsAppLink(){
    return StorageKeys.getWhatAppLink(this.numberPhoneChateemosContactUs,"Hola!, vengo desde Maya y tengo una consulta");
  }

  get isActiveNumberPhoneChateemosContactUsParam() {

    const parameters: any = this.parametersService.parameters || [];

    const prefijoParameter = 'CHATEEMOS';
    let paramChateemos = parameters.find((param: any) => param.group == StorageKeys.PARAMETER_CONF_CONTACTANOS && param.key === prefijoParameter);
    
    if(paramChateemos!=null){
      if(paramChateemos.valueString!=''){
        this.numberPhoneChateemosContactUs = paramChateemos.valueString;
        return true;
      }      
    }
    return false;
  }

  get showEstadoCasos() {
      try {
        let isPeruCountryTEC = this.authService.isPeruCountryTEC();
        let showOnlyPeru = StorageKeys.SHOW_ONLY_PERU_FLAG;

        return isPeruCountryTEC && showOnlyPeru;
      } catch (error) {
        return false;
      }
    }

  get urlReporteCasosParam() {

    const parameters: any = this.parametersService.parameters || [];
    const prefijoParameter = StorageKeys.CONF_RP_GRUPOPERSONAL;
    let paramUrlReporteCasos = parameters.find((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT 
      && param.key === prefijoParameter
      && param.valueString === COMPONENT_REPORT.REPORTE_ESTADO_CASOS
    );
    if(paramUrlReporteCasos!=null){
      if(paramUrlReporteCasos.valueString2!=''){
        this.urlReporteCasos = paramUrlReporteCasos.valueString2 .replace('{app-component}',this.location.path().split("#")[0]);
      } 
    }   
    return this.urlReporteCasos;
  }
  
}
