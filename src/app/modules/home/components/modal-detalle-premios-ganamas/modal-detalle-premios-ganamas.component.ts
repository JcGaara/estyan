import { AfterViewInit, Component, HostListener, Input, ViewChild } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CarouselComponent,OwlOptions } from 'ngx-owl-carousel-o';

import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from '../../home.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';


@Component({
    selector: 'app-modal-detalle-premios-ganamas',
    templateUrl: './modal-detalle-premios-ganamas.component.html',
    styleUrls: ['./modal-detalle-premios-ganamas.component.scss'],
    standalone: false
})
export class ModalDetallePremiosGanamasComponent implements AfterViewInit{

  @Input() level: any ;
  @Input() campaign: any ;
  @Input() data: any ;
  @Input() index: any ;
  @ViewChild('carouselRef', { static: false }) owlCarousel!: CarouselComponent;

  optionsPremios: OwlOptions = {
    loop: false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    nav: true,
    autoWidth: false,
    dots: true,
    navSpeed: 700,
    margin: 16,
    autoHeight: false,
    navText: ['<i class="icon-arrow-left">', '<i class="icon-arrow-right">'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      600:{
        items:2
      },
      900: {
        items: 3
      },
      1024: {
        items: 3
      }
    },

  }
  isDesktop: boolean | undefined = false;


  constructor(
    public activeModal: NgbActiveModal, 
    public authService: AuthService,
    public homeService: HomeService

  ) {}



  ngAfterViewInit() {

    this.checkScreenSize(); // Recalcula la variable al redimensionar
  
    if(!this.isDesktop ){

      console.log("no es desktop")

      this.optionsPremios = {
        ...this.optionsPremios,
        autoWidth: true,
        responsive: {
          0: {
            items: 1
          },
          400: {
            items: 1
          },
          600: {
            items: 2
          },
          900: {
            items: 3
          },
          1024: {
            items: 3
          }
        }
      };
    }
 
      
    this.owlCarousel.to((this.index).toString()); // Va al tercer slide (índice base 0)
  }


  closeModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }

  ngOnDestroy(): void {
    
  }

  handleImageError(event: Event) {
    let img = event.target as HTMLImageElement
    img.src = '../../../../../assets/v3/images/no-imagen.svg';
  }
  productURL(data: any) {

    const countryCode = this.authService.getCountryCode();
    //this.homeService.getCurrentCampaignFromLocalStorage();
    const year = this.homeService.currentcampaign?.year.toString() || '';
    const campaign = this.homeService.currentcampaign?.campaign.toString().padStart(2, '0') || '';

    return this.homeService.getImageProductLink(countryCode, year, campaign, data.productCode);
  }

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.checkScreenSize(); // Recalcula la variable al redimensionar
  }

  checkScreenSize(): void {
    console.log("window.innerWidth",window.innerWidth);
    this.isDesktop = window.innerWidth >= 1024; // Calcula el estado
  }

  deleteTagsHtml(html:string){
    return CommonUtils.deleteTagsHtml(html);
  }
  
}
