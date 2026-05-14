import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ProfileService } from '../../profile.service';
import { HomeService } from 'src/app/modules/home/home.service';

@Component({
    selector: '.app-menu-item',
    templateUrl: './menu-item.component.html',
    styleUrls: ['./menu-item.component.scss'],
    standalone: false
})
export class MenuItemComponent implements OnInit {

  @Input() idItem: string ="";
  @Input() name: string ="";
  @Input() url: string ="";
  @Input() icon: string ="";
  @Input() target: string ="";
  @Input() isSatelite: boolean = false;
  @Input() SSO: boolean = false;

  @Output() navegate: EventEmitter<any> = new EventEmitter();
 

  constructor(public authService:AuthService,
    private parametersService: ParametersService,
    private translate: TranslateService,
    private profileService: ProfileService,
    private homeService: HomeService
  ){

  }
  ngOnInit(): void {
    
  }
  clickHandler($event:Event){
     this.navegate.emit($event)
  }

  blockStaff(code:any){

    let appCodes =[
      ApplicationCodes.MisCursos,
      ApplicationCodes.Pedidos,
      ApplicationCodes.PedidosUser,
      ApplicationCodes.IncorporaConYanbal,
      ApplicationCodes.MiTiendaVirtual
      ]

      if (appCodes.indexOf(code) !== -1 &&  this.authService.isStaff()  ) {
           return true
      } 

      if (code == ApplicationCodes.ReporetePedidos && this.authService.isStaff() && !this.authService.isAndinoCountry() ) {
        //solo aplica para paises como MX y GT
        return true
      }

      return false
  }

  isAndinoCountry(){
    return this.authService.isAndinoCountry()
  }

  getUrl(){
    return this.getUrlOfParmeters();
  }

  get showForYou(){
    const periodJoined = this.profileService.userDataStorage?.periodAscended;
    
    if(!periodJoined) return false;
    const currentCampaign = this.homeService.currentcampaign?.campaign || 0;
    const currentYear = this.homeService.currentcampaign?.year || 0;
    const currentDate = new Date(currentYear, currentCampaign -1, 1);

    let joinedYear = Math.floor(periodJoined / 100);
    let joinedCampaign = periodJoined % 100;
    let joinedDate = new Date(joinedYear, joinedCampaign -1 , 1);

    let diffMilliseconds = currentDate.getTime() - joinedDate.getTime();
    let diffMonths = Math.floor(diffMilliseconds / (1000 * 60 * 60 * 24 * 30));
    if(diffMonths >= 3) return false;

    const currentRank = this.profileService.userDataStorage?.rank;

    if(currentRank == 10){
      return this.idItem==ApplicationCodes.MisCursos;
    }

    if(currentRank == 30){
      return this.idItem == ApplicationCodes.IncorporaYGana;
    }

    return false;
  }



  getUrlOfParmeters() {
    let parameter;
    if (this.idItem == ApplicationCodes.DashboardDirectoras) {
      if (this.authService.isStaff()) {
        parameter = this.parametersService.parameters?.find((x:any) => 
          x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && 
          x.key == this.idItem && 
          x.valueString2 == "STAFF"
        );
      } else {
        parameter = this.parametersService.parameters?.find((x:any) => 
          x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && 
          x.key == this.idItem && 
          x.valueString2 != "STAFF"
        );
      }
    } else {
      parameter = this.parametersService.parameters?.find((x:any) => 
        x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && 
        x.key == this.idItem
      );
    }

    if (parameter && parameter.valueString) {
      return parameter.valueString.replace('{codigo-consultora}', this.authService.getUserCode());
    }

    return "";
  }

  itemIcon(){
    const translatedIcon = this.translate.instant(this.icon);

    if(translatedIcon && translatedIcon != this.icon)
      return "../../../../../assets/v2/icons/" + translatedIcon +".svg";
    else
      return ""
  }
}
