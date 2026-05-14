import { Component, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
// import { AuthService } from 'src/app/modules/auth/auth.service';

@Component({
    selector: 'app-greeting',
    templateUrl: './greeting.component.html',
    styleUrls: ['./greeting.component.scss'],
    standalone: false
})
export class GreetingComponent {

public day="";
public dateNumber="";

@Input() userName: string ="";
@Input() campaign: string="";
@Input() week: string="";


constructor(public translate: TranslateService 
){


  let dayNames: string[] = ['1','2','3','4','5', '6', '7',];
  this.dateNumber = new Date().getDate().toString()
  this.day = dayNames[new Date().getDay()]; 
}

}

