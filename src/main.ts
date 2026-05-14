/// <reference types="@angular/localize" />
import '@angular/localize/init'; 
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import './app/shared/interceptors/console-logger';

console.log('href:'+window.location.href);

if(window.location.href.indexOf('/logoutb2c')>=0){
  console.log('logout');
  //window.location.href = window.location.origin + '/#/login/azure-ad-b2c/logout';
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
