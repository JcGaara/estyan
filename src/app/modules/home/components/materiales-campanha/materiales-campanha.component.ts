import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ScrollChunksHomeService } from 'src/app/shared/services/scroll-chunks-home.service';
import { HOME_APPLICATION_SCROLL } from 'src/app/shared/utils/Constantes';
import { HiddeLoaderService } from 'src/app/shared/services/hidde-loader-banner';
import { HomeService } from '../../home.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Component({
    selector: 'app-materiales-campanha',
    templateUrl: './materiales-campanha.component.html',
    styleUrls: ['./materiales-campanha.component.scss'],
    standalone: false
})
export class MaterialesCampanhaComponent implements OnInit, AfterViewInit {
   
  @ViewChild('wrapCarrousel', { static: false }) wrapCarrouselRef!: ElementRef;
  private IS_SHOW=false;
  public carrouselWidth: number = 0;
  optionsMateriales: OwlOptions = {
    loop: false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    nav: true,
    autoWidth: true,
    dots: true,
    navSpeed: 700,
    margin: 16,
    autoHeight: false,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 4
      },
      1400: {
        items: 5
      }
    },

  }


  constructor(public homeService: HomeService,
    public lastUpdateService: LastUpdateService,
    public appConfig: AppConfig,
    public translate: TranslateService,
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService,
    public dataLayerService:DataLayerService,
    public router:Router,
    private scrollChunksHomeService:ScrollChunksHomeService,   
    public hiddeLoaderService:HiddeLoaderService
  ) {
  }

  async ngOnInit()  {

      this.hiddeLoaderService.sharedVariable$.subscribe((is_loader_banner: boolean)=>{
        if(!is_loader_banner){
          this.IS_SHOW=true;
        }else{
          
            this.scrollChunksHomeService.sharedVariable$.subscribe(({HOME_APPLICATION_SECTION,IS_SHOW})=>{
              if(HOME_APPLICATION_SECTION==HOME_APPLICATION_SCROLL.CAMPAIGN){
                this.IS_SHOW=IS_SHOW;
              }
            })
        }

      })
    
  }

  ngAfterViewInit() {
    // Calcular el ancho del carrusel después de que la vista se haya inicializado
    this.calculateCarrouselWidth();
    
    // También calcular el ancho cuando la ventana cambie de tamaño
    window.addEventListener('resize', () => {
      this.calculateCarrouselWidth();
    });
  }

  private calculateCarrouselWidth() {
    if (this.wrapCarrouselRef && this.wrapCarrouselRef.nativeElement) {
      const element = this.wrapCarrouselRef.nativeElement;
      this.carrouselWidth = element.offsetWidth;
      console.log('Ancho del carrusel:', this.carrouselWidth + 'px');
    }
  }

  openExternal($event:Event,type:any,name:any,campaing:any){
    let path = this.router.url

    this.dataLayerService.logEvent("event_click_materiales_campana", name+"_c"+campaing, path);
   
    
    let link = document.createElement('a');
    let url = `/#/external/materiales/${type}`;
    CommonUtils.handleClickRedirect(link, url);
  }

  clearForm(){

    let inputfirst_name:any = document.getElementById("first_name");
    inputfirst_name.value=""

    let inputlast_name:any = document.getElementById("last_name");
    inputlast_name.value=""


    let inputguid:any = document.getElementById("guid");
    inputguid.value=""

    let inputemail:any = document.getElementById("email");
    inputemail.value=""

    let inputredirection_url:any = document.getElementById("redirection_url");
    inputredirection_url.value=""


    let inputroles:any = document.getElementById("roles");
    inputroles.value=""

    let inputsignature:any = document.getElementById("signature");
    inputsignature.value=""
   
    let inputtimestamp:any = document.getElementById("timestamp");
    inputtimestamp.value=""

  }

  get currentcampaign(){
    return this.IS_SHOW && this.homeService.currentcampaign?.campaign
  }

  get nextCampaign(){
    return this.IS_SHOW && this.homeService.nextcampaign?.campaign;
  }

 

}
