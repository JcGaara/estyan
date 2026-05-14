import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { LoginErrorTypes } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-error',
    templateUrl: './error.component.html',
    styleUrls: ['./error.component.scss'],
    standalone: false
})
export class ErrorComponent implements OnInit {

  loginURL = ""
  errorType = LoginErrorTypes
  errorHttp:string | null= ""
  errorCode:string | null= ""

  constructor(
    private route: ActivatedRoute,
    public translate: TranslateService
  ) { }

  ngOnInit(): void {
    console.log('ErrorComponent init');
    this.route.paramMap.subscribe(params => {
      this.errorHttp = params.get('code_http')? params.get('code_http'): "" ;  
      this.errorHttp = (this.errorHttp ? this.errorHttp  : "")
      this.errorCode = params.get('code_error')? params.get('code_error'): "" ;  
      this.errorCode = (this.errorCode ? this.errorCode  : "")
    });

    this.loginURL = '/';
  }
}
