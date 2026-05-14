import { Component } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
@Component({
    selector: 'app-lista-premios',
    templateUrl: './lista-premios.component.html',
    styleUrls: ['./lista-premios.component.scss'],
    standalone: false
})
export class ListaPremiosComponent {
  optionsProducts: OwlOptions = {
    loop: true,
    items: 2,
    autoplay: false,
    center: true,
    dots: true,
    nav: true,
    navText: ['', ''],
    responsive: {
      0: {
        items: 2,
      },
      600: {
        items: 2,
      },
      1000: {
        items: 2,
      }
    },

  }

}
