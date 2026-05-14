import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AppConfig } from 'src/app/app.config';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { Location } from '@angular/common';
import { ProfileService } from 'src/app/modules/layout/profile.service';

@Component({
    selector: 'app-reportes',
    templateUrl: './reportes.component.html',
    styleUrls: ['./reportes.component.scss'],
    standalone: false
})

export class ReportesComponent implements OnInit {

  isStickyActive = false;
  lastUpdateSubscription: any;
  TagComponent: any;
  elementId: any;

  @ViewChild('btnGrupoFamiliar') btnGrupoFamiliarRef!: ElementRef;
  @ViewChild('btnGrupoPersonal') btnGrupoPersonalRef!: ElementRef;
  
  public grupoPersonalList : any[];
  public grupoFamiliarList : any[];

  constructor(
      public translate: TranslateService,
      public appConfig: AppConfig,
      private route: ActivatedRoute,
      public parametersService: ParametersService,
      private location: Location,
      public profileService:ProfileService,
  ) {
    this.grupoPersonalList = this.cargarGrupoPersonalList();
    this.grupoFamiliarList = this.cargarGrupoFamiliarList();
  }


  cargarGrupoPersonalList():any[]{

    let newArray: any[] = [];

    const parameters: any = this.parametersService.parameters || [];
    const parametersFilter = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key==StorageKeys.CONF_RP_GRUPOPERSONAL)

    parametersFilter.forEach((item: any) => {
      let object = {
        tag: null,
        titulo: null,
        urlImagen: null,
        urlRedirect: null,
        orden:null,
      }

      let urlRedirect = item.valueString2
      urlRedirect = urlRedirect.replace('{app-component}',this.location.path().split("#")[0]);

      object.tag = item.valueString;
      object.titulo = item.description;
      object.urlImagen = item.valueString3;
      object.urlRedirect = urlRedirect;
      object.orden = item.value;

      newArray.push(object);
    });

    newArray = newArray.sort((a, b) => a.orden - b.orden)
    return newArray;
  }


    cargarGrupoFamiliarList():any[]{

    let newArray: any[] = [];

    const parameters: any = this.parametersService.parameters || [];
    const parametersFilter = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key==StorageKeys.CONF_RP_GRUPOFAMILIAR)

    parametersFilter.forEach((item: any) => {
      let object = {
        tag: null,
        titulo: null,
        urlImagen: null,
        urlRedirect: null,
        orden:null,
      }

      let urlRedirect = item.valueString2
      urlRedirect = urlRedirect.replace('{app-component}',this.location.path().split("#")[0]);

      object.tag = item.valueString;
      object.titulo = item.description;
      object.urlImagen = item.valueString3;
      object.urlRedirect = urlRedirect;
      object.orden = item.value;

      newArray.push(object);
    });

    newArray = newArray.sort((a, b) => a.orden - b.orden)
    return newArray;
  }



    ngAfterViewInit(): void {

      let _self = this;

      this.route.fragment.subscribe(async (fragment: any) => {

         let listaPersonal = _self.cargarGrupoPersonalList();
         let listaFamiliar = _self.cargarGrupoFamiliarList();

          if(fragment !=null || fragment !=undefined)
            {
              if(listaPersonal.some((x)=>x.tag==fragment)){
                this.btnGrupoPersonalRef.nativeElement.click();
              }
              else if(listaFamiliar.some((x)=>x.tag==fragment)){
                this.btnGrupoFamiliarRef.nativeElement.click();
              }else
                {
                  this.btnGrupoPersonalRef.nativeElement.click();
                }
            }else{
              this.btnGrupoPersonalRef.nativeElement.click();
            }
      });
    }

    async ngOnInit() {
    }

    get showGrupoFamiliar() {

      try {
        const rank = parseInt(this.profileService.userDataStorage.rank);
        return rank >70;

      } catch (error) {
        return false;
      }
    }

  /*
  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      if (window.scrollY > triggerPosition) {
        this.isStickyActive = true;
      } else {
        this.isStickyActive = false;
      }
    }
  }
    */
}



