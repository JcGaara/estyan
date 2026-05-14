import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { BackService } from 'src/app/shared/services/back.service';

@Component({
    selector: 'app-legales',
    templateUrl: './legales.component.html',
    styleUrls: ['./legales.component.scss'],
    standalone: false
})
export class LegalesComponent implements OnInit {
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
