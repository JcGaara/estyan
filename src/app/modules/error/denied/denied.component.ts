import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-denied',
    templateUrl: './denied.component.html',
    styleUrls: ['./denied.component.scss'],
    standalone: false
})
export class DeniedComponent implements OnInit {

  countryCode:string|null = "";
  _codeError:string|null = '';

  constructor(
    public translate: TranslateService,
    private route: ActivatedRoute
  ) {
  }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this._codeError = params.get('codeError')? params.get('codeError'): "" ;
      this.countryCode = params.get('codeCountry')? params.get('codeCountry'): "" ;
      // this.translate.use(this.countryCode?.toLowerCase()??''); 
    });
  }
  get codeError() { return this._codeError }
  


}