import { Component } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { BackService } from 'src/app/shared/services/back.service';
@Component({
    selector: 'app-yanbal-responde',
    templateUrl: './yanbal-responde.component.html',
    styleUrls: ['./yanbal-responde.component.scss'],
    standalone: false
})
export class YanbalRespondeComponent {
  constructor(
    public authService:AuthService,
    public backService: BackService
  ){
  }

  ngOnInit() {
    this.backService.showBack = true;
  }

  get countryCode(){
    return this.authService.getCountryCode().toUpperCase()
  }
}
