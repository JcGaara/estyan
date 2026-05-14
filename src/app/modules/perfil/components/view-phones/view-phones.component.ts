import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
@Component({
    selector: 'app-view-phones',
    templateUrl: './view-phones.component.html',
    styleUrls: ['./view-phones.component.scss'],
    standalone: false
})

export class ViewPhonesComponent {
  countryCode: string = "";
  parameters: any[] = [];
  @Input() model: any;
  countryCodePhone: string = "";
  editPhone: boolean = false;

  constructor(private authService: AuthService, private router: Router,
              private appConfig: AppConfig,
              private parametersService: ParametersService
            ) {
    this.countryCode = this.authService.getCountryCode();
    this.editPhone = this.appConfig.getConfig().editPhone || false;
  }

  async ngOnInit(): Promise<void> {
    await this._parametersAsync();
  }

  get IS_STAFF() { return this.authService.isStaff(); }

  formatPhoneNumber(phoneNumber: string): string {
    if (!phoneNumber?.trim())
      return "";
    // Normaliza el número eliminando espacios o caracteres no numéricos
    phoneNumber = phoneNumber.replace(/\s|-|\+|\(|\)/g, '');

    const mainNumber = phoneNumber.startsWith(this.countryCodePhone) ? phoneNumber.slice(this.countryCodePhone.length) : phoneNumber;
    return `(${this.countryCodePhone}) ${mainNumber}`;
  }

  private _parametersAsync() {
    return new Promise(async (resolve, reject) => {
 
          if(this.parametersService.parameters.length == 0){
            await this.parametersService.getParametersBackend();
          }
          
          if (this.parametersService.parameters.length > 0) {
            const FIND_MOBILE_PHONE = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PROFILE_MOBILE_PHONE && x.key == StorageKeys.PROFILE_MOBILE_PHONE_COUNTRY) as any;
            this.countryCodePhone = FIND_MOBILE_PHONE.valueString.replace('+', '');
            resolve(true);
          }
        
    })
  }

  ngRedirectEdit(event: any) {
    event.preventDefault();
    if (!this.IS_STAFF) {
      this.router.navigate(['/perfil/editar-celular'])
    }
  }
}