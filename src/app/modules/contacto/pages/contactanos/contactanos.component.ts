import { Component } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { BackService } from 'src/app/shared/services/back.service';


@Component({
    selector: 'app-contactanos',
    templateUrl: './contactanos.component.html',
    styleUrls: ['./contactanos.component.scss'],
    standalone: false
})
export class ContactanosComponent {
  
  constructor(
    public authService:AuthService,
    private backService: BackService,
  ){

  }

  ngOnInit() {
    this.backService.showBack = true;
  }

  get countryCode(){
    return this.authService.getCountryCode().toUpperCase()
  }

}
