import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ReporteDePedidosService } from 'src/app/modules/mis-pedidos/services/reporte-de-pedidos.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { countries } from 'src/app/shared/utils/countries-data';

@Component({
    selector: 'app-external',
    imports: [],
    templateUrl: './external.component.html',
    styleUrls: ['./external.component.scss']
})
export class ExternalComponent implements OnInit, OnDestroy {
  urlPlaceOrder: any
  urlEditProfile: any
  urlEligeCrecer: any;
  private routerSubscription: Subscription | undefined;
  constructor(private route: ActivatedRoute, public authService: AuthService, public profileService: ProfileService, public appConfig: AppConfig, public http: HttpClient, public homeService: HomeService, public reporteDePedidosService: ReporteDePedidosService,
              private utils: CommonUtils,private router: Router,private dataLayerService: DataLayerService,
              public parametersService: ParametersService
  ) { }
  async ngOnInit() {

    if (this.parametersService.parameters.length==0) {
      await this.parametersService.loadDataParameters();
    }  

    let obj = this.appConfig.getConfig().countriesLogin.find((z: { value: any; }) => z.value == this.authService.getCountryCode().toLowerCase());
    this.urlEditProfile = obj.urlEditProfile;
    this.urlPlaceOrder = obj.urlPlaceOrder;
    this.urlEligeCrecer = obj.urlEligeCrecer;

    this.route.params.subscribe(async (params) => {
      const code = params['code'];

      switch (code) {
        case ApplicationCodes.Herramientas:
          this.openMisHerramientas();
          break;
        case ApplicationCodes.MisCursos:
          if (!this.authService.isStaff()) {
          this.openMisCursos();
          }
          break
        case ApplicationCodes.CrediYanbal:
          this.openCrediyanbal(code);

          break;
        case ApplicationCodes.MiCatalogoDigital:
          this.openCatalogoDigital(code);

          break;
        case ApplicationCodes.IncorporaConYanbal:
          if (!this.authService.isStaff()) {
          this.openIncorporaYanbal(code);
          }

          break;
        case ApplicationCodes.MiTiendaVirtual:

        if (!this.authService.isStaff()) {
          this.openSatelite(code)
        }

          break;
        case ApplicationCodes.AppCuadrante:
          this.openSatelite(code)

          break;
        case ApplicationCodes.AppParPlus:
          this.openSatelite(code)

          break;
        case ApplicationCodes.DashboardDirectoras:
          this.openSatelite(code)

          break;
        case ApplicationCodes.PortaldeNegocioEditProfile:
          this.openActualizarDatos(code)
          break;
        case ApplicationCodes.PortaldeNegocio:
          this.openSatelite(code)
          break;
        case ApplicationCodes.Pedidos:
          if (!this.authService.isStaff()) {
          this.openPedidos()
          }
          break;
        case ApplicationCodes.PedidosUser:
          if (!this.authService.isStaff()) {
          this.openPedidosUser()
          }
        break;
        case ApplicationCodes.EligeCrecer:
          this.openEligeCrecer();
          break;
        case ApplicationCodes.PagoSeguro:
          this.openSatelite(code)
          break;
          case ApplicationCodes.SolcitarCredito:
            let consultantCode = this.route.snapshot.queryParamMap.get('consultantCode');
            this.openSatelite(code, consultantCode)
            break;
        case ApplicationCodes.MaterialesGanaMas:
            this.openMaterialesCampanna(code)
            break;
        case ApplicationCodes.MaterialesVerTodo:
            this.openMaterialesCampanna(code)
            break;
        default:
        //this.openSatelite(itemMenu)

      }

      const type = params['type'];
      if (type) {
        this.openMateriales(type);
      }

      const orderCode = params["ordercode"];
      const deliveryDate = params["deliverydate"];

      if (orderCode && deliveryDate) {
        this.openToEvidence(orderCode, deliveryDate)
      }

      if(orderCode && !deliveryDate){
        this.urlPlaceOrder = this.appConfig.getConfig().menu.find((item: any) => item.code === ApplicationCodes.PortaldeNegocioDetallePedidos).url;
        await this.openPedidosDetalle(orderCode);
      }


    });

    this.routerSubscription = this.router.events.subscribe((event: any) => {
      
            this.dataLayerService.logEventPage("content_view", this.router.url, "Herramientas Externo");
        
    });



  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  async openToEvidence(orderCode: any, deliveryDate: any) {

    let url: any = await this.reporteDePedidosService.getUrlEvidence(encodeURIComponent(orderCode), encodeURIComponent(deliveryDate));
    console.log(orderCode)
    if (url.data) {
      const url_href = this.utils.sanitizeUrl(url.data);

      setTimeout(function () {
        window.location.href = url_href;
      }, 500);
    }


  }

  async openEligeCrecer() {
    let urlResponse = await this.profileService.generateTokenSateliteByCode(ApplicationCodes.EligeCrecer, this.urlEligeCrecer);
    setTimeout(function () {
      window.location.href = urlResponse;
    }, 500);
  }


  async openPedidos() {
    let urlResponse = await this.profileService.generateTokenSateliteByCode(ApplicationCodes.Pedidos, this.urlPlaceOrder);
    setTimeout(function () {
      window.location.href = urlResponse;
    }, 500);
  }

  async openPedidosDetalle(orderNumber: string) {
    let urlResponse = await this.profileService.generateTokenSateliteByCode(ApplicationCodes.Pedidos, this.urlPlaceOrder);

    urlResponse = urlResponse.replace('{order}', encodeURIComponent(orderNumber));
    const url_href = this.utils.sanitizeUrl(urlResponse);

    setTimeout(function () {
    
      window.location.href = url_href;
    }, 500);
  }

  async openPedidosUser() {
    let menu: any[] = this.appConfig.getConfig().menu;
    let url = menu.find(x => x.code == "PEDI").url
    if (url) {
      let response: any = await this.authService.generateTokenSatelite(ApplicationCodes.Pedidos, this.authService.getUserCode())
      url = url.replace('{token}', response.data.token).replace('{countryCode}', this.authService.getCountryCode().toUpperCase()).replace('{pais}', this.getCountryNameByCode(this.authService.getCountryCode().toLowerCase()))
      setTimeout(function () {
        window.location.href = url;
      }, 500);


    }
  }


  openMateriales(code: any) {

    this.homeService.getMaterialsURL(code).subscribe({
      next: (response) => {

        let { data }: any = response.body;
        if (response.status == 200) {

          let endpoint = data.endpoint
          let type = data.type

          if (type == "CAT") {
            if (endpoint && endpoint.length > 0) {
              setTimeout(function () {
                window.location.href = endpoint
              }, 500);
            }
          }

          if (type == "DAM") {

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

            let inputredirection_url: any = document.getElementById("redirection_url");
            inputredirection_url.value = data.redirection_url

            let inputroles: any = document.getElementById("roles");
            inputroles.value = data.roles

            let inputsignature: any = document.getElementById("signature");
            inputsignature.value = data.signature

            let inputtimestamp: any = document.getElementById("timestamp");
            inputtimestamp.value = data.timestamp

            let inputTitle: any = document.getElementById("title");
            inputTitle.value = data.title

            let inputCountry: any = document.getElementById("country");
            inputCountry.value = data.country

            let inputCompany: any = document.getElementById("company");
            inputCompany.value = data.company

            form.submit()
            this.clearForm()
          }

        }
      },
      error: (e) => {
        console.log(e);
      },
    })


  }

  clearForm() {

    let inputfirst_name: any = document.getElementById("first_name");
    inputfirst_name.value = ""

    let inputlast_name: any = document.getElementById("last_name");
    inputlast_name.value = ""


    let inputguid: any = document.getElementById("guid");
    inputguid.value = ""

    let inputemail: any = document.getElementById("email");
    inputemail.value = ""

    let inputredirection_url: any = document.getElementById("redirection_url");
    inputredirection_url.value = ""


    let inputroles: any = document.getElementById("roles");
    inputroles.value = ""

    let inputsignature: any = document.getElementById("signature");
    inputsignature.value = ""

    let inputtimestamp: any = document.getElementById("timestamp");
    inputtimestamp.value = ""

    let inputTitle: any = document.getElementById("title");
    inputTitle.value = ""

    let inputCountry: any = document.getElementById("country");
    inputCountry.value = ""

    let inputCompany: any = document.getElementById("company");
    inputCompany.value = ""
  }

  async openActualizarDatos(code: any) {


    let urlResponse = await this.profileService.generateTokenSateliteByCode(ApplicationCodes.PortaldeNegocio, this.urlEditProfile);

    if (urlResponse && urlResponse.length > 0) {
      setTimeout(function () {
        window.location.href = urlResponse
      }, 500);

    }


  }

  async openMisHerramientas() {

    this.authService.generateUrlMisHerramientas().subscribe({
      next: (response) => {

        let { data }: any = response.body;
        if (response.status == 200) {
          this.authService.damData = data


          let endpoint = data.endpoint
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

          let inputredirection_url: any = document.getElementById("redirection_url");
          inputredirection_url.value = data.redirection_url

          let inputroles: any = document.getElementById("roles");
          inputroles.value = data.roles

          let inputsignature: any = document.getElementById("signature");
          inputsignature.value = data.signature


          let inputtimestamp: any = document.getElementById("timestamp");
          inputtimestamp.value = data.timestamp

          let inputTitle: any = document.getElementById("title");
          inputTitle.value = data.title

          let inputCountry: any = document.getElementById("country");
          inputCountry.value = data.country

          let inputCompany: any = document.getElementById("company");
          inputCompany.value = data.company
          form.submit()

        }
      },
      error: (e) => {
        console.log(e);
      },
    })

  }

  async openMisCursos() {
    let urlResponse: any = await this.authService.generateUrlMisCursos();

    if (urlResponse.data.endpoint) {

      setTimeout(function () {
        window.location.href = urlResponse.data.endpoint
      }, 500);

    }
  }


  openCrediyanbal(codigo: any) {
    let menu: any[] = this.appConfig.getConfig().menu;
    let url = menu.find(x => x.code == codigo).url
    if (url) {

      setTimeout(function () {
        window.location.href = url
      }, 500);

    }
  }

  openCatalogoDigital(codigo: any) {

    let menu: any[] = this.appConfig.getConfig().menu;
    let url = menu.find(x => x.code == codigo).url
    if (url) {
      url = url.replace('{idioma}', 'es')
        .replace('{codigo-pais}', this.authService.getCountryCode().toUpperCase())
        .replace('{año}', this.homeService.getCampaignYear())
        .replace('{campaña}', this.homeService.getCampaign().padStart(2, '0'))
        .replace('{codigo-consultora}', this.authService.getUserCode())

      setTimeout(function () {
        window.location.href = url
      }, 500);


    }
  }

  async openIncorporaYanbal(codigo: any) {
    
    let urlRedirect = "";
    if(this.authService.getCountryCode().toUpperCase()=='CO'){
      let appCode = ApplicationCodes.IncorporaConYanbal;
      
      const urlFromParam = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == appCode)?.valueString;

      urlRedirect = urlFromParam
          .replace('{codigo-pais}', this.authService.getCountryCode())
          .replace('{codigo-consultora}', this.authService.getUserCode());
      
    }else{
      let menu: any[] = this.appConfig.getConfig().menu;
      let url = menu.find(x => x.code == codigo).url
      if (url) {
        urlRedirect = url
          .replace('{codigo-pais}', this.authService.getCountryCode())
          .replace('{codigo-consultora}', this.authService.getUserCode())
      }
    }

    if (urlRedirect) {
      setTimeout(function () {
        window.location.href = urlRedirect
      }, 500);
    }
  }



  async openSatelite(codigo: any, consultantCode?: string | null) {
    let urlFromParam = this.parametersService.parameters.find((x:any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == codigo)?.valueString;

    let urlResponse = await this.profileService.generateTokenSateliteByCode(encodeURIComponent(codigo), urlFromParam, consultantCode);
    
    if (urlResponse) {
      const url_href = this.utils.sanitizeUrl(urlResponse);

      setTimeout(function () {
        window.location.href = url_href;
      }, 500);
    }
  }

  getCountryNameByCode(countrycode: string): string {
    return countries.find(z => z.code == countrycode)?.name || "";
  }

    async openMaterialesCampanna(code:string) {


    this.authService.generateUrlMaterialesCampanna(code).subscribe({
      next: (response) => {

        let { data }: any = response.body;
        if (response.status == 200) {
          this.authService.damData = data


          let endpoint = data.endpoint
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

          let inputredirection_url: any = document.getElementById("redirection_url");
          inputredirection_url.value = data.redirection_url

          let inputroles: any = document.getElementById("roles");
          inputroles.value = data.roles

          let inputsignature: any = document.getElementById("signature");
          inputsignature.value = data.signature


          let inputtimestamp: any = document.getElementById("timestamp");
          inputtimestamp.value = data.timestamp

          let inputTitle: any = document.getElementById("title");
          inputTitle.value = data.title

          let inputCountry: any = document.getElementById("country");
          inputCountry.value = data.country

          let inputCompany: any = document.getElementById("company");
          inputCompany.value = data.company
          form.submit()

        }
      },
      error: (e) => {
        console.log(e);
      },
    })

  }



}
