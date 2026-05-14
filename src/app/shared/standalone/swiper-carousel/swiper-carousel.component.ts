import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, input, ViewChild } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
// import { CarouselModule } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-swiper-carousel',
  imports: [IconComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './swiper-carousel.component.html',
  styleUrl: './swiper-carousel.component.scss',
  standalone: true
})
export class SwiperCarouselComponent implements AfterViewInit {
  @ViewChild('swiperEl', { static: true }) swiperEl!: ElementRef<any>;
  slidesPerView = input<'auto' | number>(3);
  spaceBetween = input<number>(12);

  isBeginning = true;
  isEnd = false;

  ngAfterViewInit() {
    const swiper = this.swiperEl.nativeElement;

    Object.assign(swiper, {
      slidesPerView: this.slidesPerView(),
      spaceBetween: this.spaceBetween(),
    });

    swiper.initialize();

    swiper.addEventListener('swiperprogress', () => {
      this.syncState();
    });

    swiper.addEventListener('swiperslidechange', () => {
      this.syncState();
    });
  }

  private syncState() {
    const swiper = this.swiperEl.nativeElement.swiper;
    if (!swiper) return;

    this.isBeginning = swiper.isBeginning;
    this.isEnd = swiper.isEnd;
  }

  prev() {
    this.swiperEl.nativeElement.swiper.slidePrev();
  }

  next() {
    this.swiperEl.nativeElement.swiper.slideNext();
  }
}
