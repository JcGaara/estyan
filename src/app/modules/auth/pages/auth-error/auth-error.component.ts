import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LoginErrorTypes } from 'src/app/shared/utils/Constantes';
import { AuthService } from '../../auth.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-auth-error',
    templateUrl: './auth-error.component.html',
    styleUrls: ['./auth-error.component.scss'],
    standalone: false
})
export class AuthErrorComponent implements OnInit, OnDestroy {

  loginURL = ""
  errorType = LoginErrorTypes
  errorCode: string | null = ""
  isAzureAD: string | null = ''
  private routerSubscription: Subscription | undefined;

  constructor(
    public authService: AuthService,
    private route: ActivatedRoute,
    private dataLayerService: DataLayerService,
    private router: Router,
    public translate: TranslateService
  ) { }

  ngOnInit(): void {
    console.log(this.authService.getCountryCode());
    this.translate.setDefaultLang(this.authService.getCountryCode());
    this.translate.use(this.authService.getCountryCode());

    this.routerSubscription = this.router.events.subscribe((event: any) => { // subscribe to router events

      this.dataLayerService.logEventPage("content_view", this.router.url, "Error");

    });


    this.isAzureAD = this.route.snapshot.queryParams['isAzureAD'];
    this.route.paramMap.subscribe(params => {
      this.errorCode = params.get('code') ? params.get('code') : "";
      this.errorCode = (this.errorCode ? this.errorCode : "")
    });

    this.loginURL = window.location.origin + "/#/id";
    if (this.isAzureAD) {
      this.loginURL = window.location.origin + "/#/login-staff";
    }
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

}
