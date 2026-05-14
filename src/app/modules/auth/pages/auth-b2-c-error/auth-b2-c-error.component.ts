import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth.service';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-auth-b2-c-error',
    templateUrl: './auth-b2-c-error.component.html',
    styleUrls: ['./auth-b2-c-error.component.scss'],
    standalone: false
})
export class AuthB2CErrorComponent implements OnInit {

  countryCode:string|null = "";
  _codeError:string|null = '';
  info:string|null = '';

  constructor(
    public authService: AuthService,
    public translate: TranslateService,
    private route: ActivatedRoute
  ) {
  }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this._codeError = params.get('codeError')? params.get('codeError'): "" ;
      this.countryCode = params.get('codeCountry')? params.get('codeCountry'): "" ;
      this.translate.use(this.countryCode?.toLowerCase()??''); 
    });
    this.route.queryParamMap.subscribe(params => {
      const encodedInfo = params.get('info') || '';
      try {
        this.info = encodedInfo ? atob(encodedInfo) : '';
      } catch {
        this.info = '';
      }
    });
  }
  get codeError() { return this._codeError }
  


}