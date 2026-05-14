import { Component, effect, inject, input, OnDestroy, signal, ViewChild } from '@angular/core';
import { CarouselComponent, CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { IAwardsDataExtra, TYPE_MSG_AWARD } from 'src/app/shared/models/api';
import { ScreenService } from 'src/app/shared/services/iu';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';

@Component({
  selector: 'app-awards-campaing',
  imports: [CarouselModule, NotificationComponent, BadgeComponent, NgxTranslateModule],
  templateUrl: './awards-campaing.component.html',
  styleUrl: './awards-campaing.component.scss',
  standalone: true
})
export class AwardsCampaingComponent implements OnDestroy {
  public readonly screenService = inject(ScreenService);
  @ViewChild('owl', { static: false }) owlCarousel!: CarouselComponent;
  inAwardsSort = input<IAwardsDataExtra[]>([]);
  isViewCard = input<boolean>(false);
  maxCardDk = input<number>(3);
  maxCardTb = input<number>(3);
  isCurrentCampViewCard = input<boolean>(false);

  maxCardMb = signal<number>(1);

  optionsMateriales: OwlOptions = {} as OwlOptions;
  showNumAwards = signal(false);
  showCardGeneric = signal(false);
  contentWidth = signal("100%");
  showCarousel = signal(true);
  isLastViewInit = signal(false);

  readonly CONS_TYPE_MSG_AWARD = TYPE_MSG_AWARD;

  constructor() {
    effect(() => {
      if (this.screenService.isMobile()) {
        this.showNumAwards.set(this.inAwardsSort().length > 1);
        this.setOptions(this.isViewCard() ? 1.25 : 1.5, false, this.showNumAwards());
        this.setContentWidth(true, false);
      } else if (this.screenService.isTablet()) {
        this.setContentWidth(false, true);
        this.showNumAwards.set(this.inAwardsSort().length > this.maxCardTb());
        this.setOptions(this.inAwardsSort().length > this.maxCardTb() ? (this.isViewCard() ? this.maxCardTb() + 0.25 : this.maxCardTb()) : ((this.isViewCard() && this.inAwardsSort().length < this.maxCardTb()) ? this.inAwardsSort().length + 1 : this.inAwardsSort().length), true, this.showNumAwards());
      } else {
        this.showNumAwards.set(this.inAwardsSort().length > this.maxCardDk());
        this.setContentWidth(false, false);
        this.setOptions(this.maxCardDk(), true, this.showNumAwards());
      }
    })
  }

  setContentWidth(isMobile: boolean, isTablet: boolean) {
    this.showCardGeneric.set(false);
    if (isMobile) {
      //  MOBILE
      this.contentWidth.set(`100%`);
    } else if (isTablet) {
      // TABLET
      const auxSize = this.inAwardsSort().length > this.maxCardTb() ? this.maxCardTb() : this.inAwardsSort().length;
      if (this.isViewCard()) {
        if (this.inAwardsSort().length < this.maxCardTb()) {
          if (this.isCurrentCampViewCard()) {
            this.showCardGeneric.set(true);
            this.contentWidth.set(`100%`);
          } else {
            const aux = (234 * (auxSize)) + (((auxSize) - 1) * 12);
            this.contentWidth.set(`${aux}px`);
          }

        } else {
          this.contentWidth.set(`100%`);
        }
      } else {
        const aux = (258 * auxSize) + ((auxSize - 1) * 12);
        this.contentWidth.set(`${aux}px`);
      }
    } else {
      // DESKTOP
      const auxSize = this.inAwardsSort().length > this.maxCardDk() ? this.maxCardDk() : this.inAwardsSort().length;
      if (this.isViewCard()) {
        if (this.inAwardsSort().length < this.maxCardDk()) {
          if (this.isCurrentCampViewCard()) {
            this.showCardGeneric.set(true);
            const aux = (224 * (auxSize + 1)) + (((auxSize + 1) - 1) * 12);
            this.contentWidth.set(`${aux}px`);
          } else {
            const aux = (224 * (auxSize)) + (((auxSize) - 1) * 12);
            this.contentWidth.set(`${aux}px`);
          }

        } else {
          this.contentWidth.set(`100%`);
        }
      } else {
        const aux = (277 * auxSize) + ((auxSize - 1) * 12);
        this.contentWidth.set(`${aux}px`);
      }
    }

    this.validateReset();
  }

  setOptions(items: number, nav: boolean, isDrag: boolean) {
    this.optionsMateriales = {
      autoplay: false,
      loop: false,
      rewind: false,
      slideBy: 1,
      stagePadding: 0,
      mouseDrag: isDrag,
      touchDrag: isDrag,
      pullDrag: false,
      dots: true,
      navSpeed: 300,
      margin: 12,
      autoWidth: true,
      autoHeight: false,
      nav: nav,
      items: items,
      navText: [
        '<img src="/icons/chevron-circle2.svg" alt="prev" [width]="44"[height]="44" style="transform: rotate(180deg);">',
        '<img src="/icons/chevron-circle2.svg" alt="next" [width]="44"[height]="44">'
      ],
    }
  }

  validateReset() {
    this.showCarousel.set(false);
    Promise.resolve().then(() => {
      this.showCarousel.set(true);
    });
  }

  ngOnDestroy(): void {
    // if (this.owlCarousel) this.owlCarousel.ngOnDestroy();
    // this.owlCarousel?.carouselService?.onDestroy?.();
  }
}
