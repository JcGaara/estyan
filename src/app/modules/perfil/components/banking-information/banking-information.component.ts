import { Component, Input, OnInit } from '@angular/core';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-banking-information',
    templateUrl: './banking-information.component.html',
    styleUrls: ['./banking-information.component.scss'],
    standalone: false
})
export class BankingInformationComponent implements OnInit {

  @Input() model: any;
  @Input() isDir: boolean = false;
  @Input() isAssisstant: Boolean = false;
  @Input() isStaff: boolean = false;

  phoneNumber: string = '';
  paramChateemos: any;
  constructor(
    private parametersService: ParametersService
  ) { 
    const parameters: any = this.parametersService.parameters || [];
    this.phoneNumber = parameters.find((param: any) => param.key === StorageKeys.PROFILE_ADDRESS_PHONE_INFO)?.valueString || '';
    const prefijoParameter = 'CHATEEMOS';
    this.paramChateemos = parameters.find((param: any) => param.group == StorageKeys.PARAMETER_CONF_CONTACTANOS && param.key === prefijoParameter) || '';
  }

  ngOnInit(): void {
    console.log(this.model);
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case '1':
        return 'Cuenta de ahorros';
      case '0':
        return 'Cuenta corriente';
      default:
        return '';
    }
  }

  get getWhatsAppLink(){
    let numberPhoneChateemosContactUs = this.paramChateemos?.valueString;
    return StorageKeys.getWhatAppLink(numberPhoneChateemosContactUs,"Hola!, vengo desde Maya y tengo una consulta");
  }
}


