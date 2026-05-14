import { Component } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { BackService } from 'src/app/shared/services/back.service';
@Component({
    selector: 'app-preguntas-frecuentes',
    templateUrl: './preguntas-frecuentes.component.html',
    styleUrls: ['./preguntas-frecuentes.component.scss'],
    standalone: false
})
export class PreguntasFrecuentesComponent {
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
