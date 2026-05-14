import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
    selector: 'app-pedidos',
    templateUrl: './pedidos.component.html',
    styleUrls: ['./pedidos.component.scss'],
    standalone: false
})
export class PedidosComponent {
   
  @Input() orders:any= []
  public  elementId : string = "";


  constructor(
    private route: ActivatedRoute,

  ) { 

    console.log(this.orders)

  }


  ngAfterViewInit() {

    this.route.fragment.subscribe(async (fragment: any) => {
        this.elementId = fragment;
    });
  }


  
}
