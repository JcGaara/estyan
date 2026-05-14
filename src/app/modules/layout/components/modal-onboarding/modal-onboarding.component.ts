import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CarouselComponent, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

import { ParametersService } from 'src/app/shared/services/parameters.service';

@Component({
    selector: 'app-modal-onboarding',
    templateUrl: './modal-onboarding.component.html',
    styleUrls: ['./modal-onboarding.component.scss'],
    standalone: false
})
export class ModalOnboardingComponent implements OnInit, AfterViewInit {
  @ViewChild('carouselRef', { static: false }) owlCarousel!: CarouselComponent;

  showCarousel: boolean = false;

  currentSlide: number = 0;
  isLastSlide: boolean = false;
  isFirstSlide: boolean = true;

  customOptions: OwlOptions = {
    loop: false,
    autoplay: false,
    center: true,
    dots: true,
    autoHeight: false,
    autoWidth: false,
    nav: false, // Ocultamos los botones de navegación por defecto
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      600: {
        items: 1
      },
      1000: {
        items: 1
      }
    }
  };

  constructor(
    public activeModal: NgbActiveModal,
    public dataLayerService: DataLayerService,

    public parametersService: ParametersService
  ) { }

  ngOnInit(): void {


  }

  ngAfterViewInit(): void {
    // El carrusel está listo
    setTimeout(() => {
      this.showCarousel = true;
    }, 500);
  }

  getData(data: SlidesOutputData) {
    this.currentSlide = data.startPosition || 0;
    if (this.parametersService.onboarding && this.parametersService.onboarding.length > 0) {
      this.isLastSlide = this.currentSlide === this.parametersService.onboarding.length - 1;
      this.isFirstSlide = this.currentSlide === 0;
    }
  }

  get currentSlideNumber(): number {
    return this.currentSlide + 1;
  }

  get totalSlides(): number {
    return this.parametersService.onboarding ? this.parametersService.onboarding.length : 0;
  }

  get progressText(): string {
    if (this.totalSlides === 0) return '0/0';
    return `${this.currentSlideNumber}/${this.totalSlides}`;
  }

  get currentItem(): any {
    if (this.parametersService.onboarding && this.parametersService.onboarding.length > 0) {
      return this.parametersService.onboarding[this.currentSlide];
    }
    return null;
  }

  get currentItemUrlAccionable(): string | null {
    const item = this.currentItem;
    return item && item.urlAccionable ? item.urlAccionable : null;
  }

  getUrlTarget(url: string | null): string {
    if (!url) return '_self';
    return url.startsWith('http') ? '_blank' : '_self';
  }

  hasParagraph(titulo: string): boolean {
    if (!titulo) return false;
    // Verificar si contiene un elemento <p>
    return titulo.toLowerCase().includes('<p>') || titulo.toLowerCase().includes('<p ');
  }

  goToPrevious(): void {
    if (this.owlCarousel) {
      // Usamos .to() en lugar de .prev() para evitar problemas en iOS
      const prevIndex = this.currentSlide - 1;
      if (prevIndex >= 0) {
        this.owlCarousel.to(prevIndex.toString());
      }
    }
  }

  goToNext(): void {
    if (this.isLastSlide) {
      // Si es el último slide, cerrar el modal
      this.acceptModal(new Event('click'));
    } else {
      // Si no es el último, avanzar al siguiente slide
      if (this.owlCarousel) {
        this.owlCarousel.next();
      }
    }
  }

  closeModal($event: Event): void {
    $event.preventDefault();
    this.dataLayerService.logEvent("event_click_omitir", "pop_up_onboarding", "/inicio");
    this.activeModal.dismiss("close");
  }

  acceptModal($event: Event): void {
    $event.preventDefault();
    this.dataLayerService.logEvent("event_click_seguir", "pop_up_onboarding", "/inicio");
    this.activeModal.close("accept");
  }

}

