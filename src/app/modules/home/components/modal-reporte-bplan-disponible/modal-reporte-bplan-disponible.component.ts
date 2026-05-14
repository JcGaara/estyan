import { Component, Input, ViewChild, AfterViewInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CarouselComponent, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';


@Component({
    selector: 'app-modal-reporte-bplan-disponible',
    templateUrl: './modal-reporte-bplan-disponible.component.html',
    styleUrls: ['./modal-reporte-bplan-disponible.component.scss'],
    standalone: false
})
export class ModalReporteBplanDisponibleComponent implements AfterViewInit {

  @Input() response: any;
  @Input() weekCampaign: string = '';
  @Input() currentCampaign: string = '';
  @Input() countryCode: string = '';
  @Input() consultantCode: string = '';
  @ViewChild('carouselRef', { static: false }) owlCarousel!: CarouselComponent;

  showSlider: boolean = false;
  showCarousel: boolean = true;
  currentSlide: number = 0;

  get totalSlides(): number { return (!this.isMobile && this.isFirstWeek) ? 6 : 5; }
  get isFirstSlide(): boolean { return this.currentSlide === 0; }
  get isLastSlide(): boolean  { return this.currentSlide === this.totalSlides - 1; }

  customOptions: OwlOptions = {
    loop: false,
    autoplay: false,
    center: true,
    dots: true,
    autoHeight: false,
    autoWidth: false,
    nav: false,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    responsive: {
      0:    { items: 1 },
      400:  { items: 1 },
      600:  { items: 1 },
      1000: { items: 1 }
    }
  };

  constructor(public activeModal: NgbActiveModal,    public dataLayerService: DataLayerService,) {}

  ngAfterViewInit(): void {

if(this.isFirstWeek && !this.isMobile){
  this.openSlider();
}

  }

  get isFirstWeek(): boolean {
    return this.weekCampaign === 'S01';
  }

  openSlider(): void {
    this.showSlider = true;
    setTimeout(() => { this.showCarousel = true; }, 100);
  }

  getData(data: SlidesOutputData): void {
    this.currentSlide = data.startPosition || 0;
  }

  goToPrevious(): void {
    if (!this.isFirstSlide && this.owlCarousel) {
      this.owlCarousel.to((this.currentSlide - 1).toString());
    }
  }

  goToNext(): void {
    if (this.isLastSlide) {
      if(!this.isMobile){
         this.dataLayerService.logEvent("event_click_fin_descarga_bplan","primera semana - finalizar", "/inicio");
        this.downloadFile();
      }else{
        this.dataLayerService.logEvent("event_click_finalizar_bplan","finalizar", "/inicio");
        this.closeModal(new Event('close'));
      }
    } else if (this.owlCarousel) {
      this.owlCarousel.next();
    }
  }

  downloadFile(): void {


    this.dataLayerService.logEvent("event_click_descarga_bplan","Descarga_bplan", "/inicio");
    let fileName = "";
    const file = this.response.body;
    const contentDisposition: string = this.response.headers.get("Content-Disposition");
    
    if(contentDisposition){
      const arrFileAtr = contentDisposition.split(";");
       fileName = arrFileAtr[1].split("=")[1];
    }else{
       fileName = "Contacto_Directora_"+this.currentCampaign+"_"+this.countryCode+"_"+this.consultantCode+".xlsm";
    }
    
  


    const blob = new Blob([file], { type: 'application/vnd.ms-excel' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(url);
    link.remove();
    this.activeModal.close('download');
  }

  closeModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.dismiss('close');
  }

  finish(): void {
    this.dataLayerService.logEvent("event_click_finalizar_bplan","finalizar", "/inicio");
    this.activeModal.close('close');
  }

    public get isMobile(){
      return StorageKeys.detectMob();
    }
}
