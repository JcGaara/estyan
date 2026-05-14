import { Component, OnInit } from '@angular/core';
import { AppConfig } from 'src/app/app.config';

@Component({
    selector: 'app-country-selector',
    templateUrl: './country-selector.component.html',
    styleUrls: ['./country-selector.component.scss'],
    standalone: false
})
export class CountrySelectorComponent implements OnInit {

  countryList:any[] = [];
  firstColumn:any[] = [];
  secondColumn:any[] = [];
  constructor(
    private appConfig: AppConfig,
  ) { }

  ngOnInit(): void {
    this.countryList = this.appConfig.getConfig().countriesLogin?.filter((z: { enabled: any; }) => z.enabled);
    this.firstColumn = this.countryList.slice(0, Math.ceil(this.countryList.length / 2));
    this.secondColumn = this.countryList.slice(Math.ceil(this.countryList.length / 2));
  }

}
