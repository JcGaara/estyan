import { Component } from '@angular/core';
import { OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { AppConfig } from 'src/app/app.config';
import { sliceContent } from 'src/app/modules/grupo-personal/config/slice-content';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { AuthService } from '../../auth.service';
export interface PhotosApi {
  id: number;
  title: string;
  url: string;
}

@Component({
    selector: 'app-introduccion',
    templateUrl: './introduccion.component.html',
    styleUrls: ['./introduccion.component.scss'],
    standalone: false
})
export class IntroduccionComponent {
  apiData: PhotosApi[] = sliceContent;
  limit: number = 5; 
  isLastSlide: boolean = false;
  
  constructor(
    public serviceAuth: AuthService,
    public appConfig: AppConfig
  ) {

  }

  ngOnInit() {
  }
  
  navTextArray: string[] = [
    "<h6 class='up bold s-14 m-0 up'> <img loading='lazy' class='pe-3' src='../../../../../assets/v2/icons/icon-chevron-left.svg'> Anterior</h5>",
    "<h6 class='up bold s-14 m-0 up'>Siguiente  <img loading='lazy' class='ps-3' src='../../../../../assets/v1/icons/chevron-right.svg'></h5>"
  ]

  customOptions: OwlOptions = {
    loop: false,
    autoplay: false,
    center: true,
    dots: true,
    autoHeight: false,
    autoWidth: false,
    nav: true,
    navText: this.navTextArray,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 1,
      },
      1000: {
        items: 1,
      }
    },

  }

  closeModal(): void {
    this.serviceAuth.stateIntro = false
    //this.serviceAuth.modalIntroduccion = true;
    LocalStorageService.SetLocalStorage(StorageKeys.GP_MODAL_INTRODUCCION, 'true');
  }

  getData(data: SlidesOutputData) {
    this.isLastSlide = data.startPosition == this.apiData.length - 1;
  }
}
