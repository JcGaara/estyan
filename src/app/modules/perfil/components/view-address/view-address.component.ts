import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
@Component({
    selector: 'app-view-address',
    templateUrl: './view-address.component.html',
    styleUrls: ['./view-address.component.scss'],
    standalone: false
})
export class ViewAddressComponent implements OnInit  {
  
  countryCode:string="";
  
  @Input() model:any;
  phoneNumber: string = '';
  paramChateemos: any;
  constructor(private authService:AuthService,private router:Router,
              private parametersService: ParametersService){     
      this.countryCode= this.authService.getCountryCode();
      const parameters: any = this.parametersService.parameters || [];
      this.phoneNumber = parameters.find((param: any) => param.key === StorageKeys.PROFILE_ADDRESS_PHONE_INFO)?.valueString || '';
      const prefijoParameter = 'CHATEEMOS';
      this.paramChateemos = parameters.find((param: any) => param.group == StorageKeys.PARAMETER_CONF_CONTACTANOS && param.key === prefijoParameter) || '';
  }

  get IS_STAFF(){return this.authService.isStaff();}
  
  ngOnInit(): void {  
   
  }
  



  get editShippingAddressURL(){

    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x:any) => x.group == StorageKeys.PROFILE_ADDRESS && x.key==StorageKeys.PROFILE_ADDRESS_URL ).length > 0) {
        let parameter=  this.parametersService.parameters.filter((x: { group: string; key: string; valueString: string; }) => x.group == StorageKeys.PROFILE_ADDRESS && x.key==StorageKeys.PROFILE_ADDRESS_URL)
        return parameter[0].valueString.trim()     
      }
     return ""
  }


  ngRedirectEdit(event: Event){
    event.preventDefault();
    this.router.navigate(['/perfil/editar-direccion'])
  }

  get getWhatsAppLink(){
    let numberPhoneChateemosContactUs = this.paramChateemos?.valueString;
    return StorageKeys.getWhatAppLink(numberPhoneChateemosContactUs,"Hola!, vengo desde Maya y tengo una consulta");
  }

  isShowTaxAddressSection():boolean{
    /*let isPeruCountryTEC = this.authService.isPeruCountryTEC();
    let showOnlyPeru = StorageKeys.SHOW_ONLY_PERU_FLAG;

    return isPeruCountryTEC && showOnlyPeru;*/
    return !this.authService.isAndinoCountry();
  }
}
