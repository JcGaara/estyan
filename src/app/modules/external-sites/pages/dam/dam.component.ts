import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { CryptoUtiles } from 'src/app/shared/utils/crypto';


@Component({
    selector: 'app-dam',
    templateUrl: './dam.component.html',
    styleUrls: ['./dam.component.scss'],
    standalone: false
})
export class DamComponent {
  constructor(private route: ActivatedRoute, public authService:AuthService) { }
  ngOnInit() {

    this.route.params.subscribe(params => {
      const key = params['key']; 

      let strJson  = CryptoUtiles.desencriptarAES(key)
      let data =  JSON.parse(strJson)
     
      console.log(data);
     
     
      let endpoint =  data.endpoint
        

      

      setTimeout(function() {
        let form: any = document.querySelector("#dam-form")
        form.action = endpoint

        let inputfirst_name: any = document.getElementById("first_name");
        inputfirst_name.value = data.first_name

        let inputlast_name: any = document.getElementById("last_name");
        inputlast_name.value = data.last_name

        let inputguid: any = document.getElementById("guid");
        inputguid.value = data.guid

        let inputemail: any = document.getElementById("email");
        inputemail.value = data.email
        let inputredirection_url:any = document.getElementById("redirection_url");
        inputredirection_url.value=data.redirection_url

        let inputroles:any = document.getElementById("roles");
        inputroles.value=data.roles

        let inputsignature: any = document.getElementById("signature");
        inputsignature.value = data.signature

        let inputtimestamp: any = document.getElementById("timestamp");
        inputtimestamp.value = data.timestamp

        form.submit()
        }, 500);


    });
  
  }
}
