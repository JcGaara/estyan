import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { TranslateService } from '@ngx-translate/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ReporteDePedidosService } from '../../services/reporte-de-pedidos.service';
import { countries } from 'src/app/shared/utils/countries-data';
import { AppConfig } from 'src/app/app.config';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';


@Component({
    selector: 'app-reporte-de-pedidos',
    templateUrl: './reporte-de-pedidos.component.html',
    styleUrls: ['./reporte-de-pedidos.component.scss'],
    standalone: false
})

export class ReporteDePedidosComponent implements OnInit, OnDestroy {

  isStickyActive = false;
  lastUpdateSubscription: any;
  public  orderCode : string = "";
  activeTab: string = 'current';
  private dataReady: boolean = false;
  
  // Suscripciones
  private dataLoadedSubscription: Subscription = new Subscription();

  constructor(
    public authService: AuthService,
    public dataLayerService: DataLayerService,
    public homeService: HomeService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public personalGroupService: GrupoPersonalService,
    public profileService: ProfileService,
    public reporteDePedidosService: ReporteDePedidosService,
    public appConfig: AppConfig,
    private route: ActivatedRoute,
  ) { }


  ngOnInit() {
    this.activeTab = 'current';
    this.reporteDePedidosService.orders = []
    
    // Suscribirse al Subject para saber cuando los datos están listos
    this.dataLoadedSubscription = this.reporteDePedidosService.dataLoaded$.subscribe((success: boolean) => {
      if (success) {
        // Los datos se cargaron exitosamente
        this.onDataLoaded();
      } else {
        // Hubo un error, cargar desde localStorage
        this.reporteDePedidosService.getDataFromLocalStorage();
        this.onDataLoaded();
      }
    });

    // Iniciar la carga de datos
    this.reporteDePedidosService.getDataFromBackend();
  }

  private onDataLoaded() {
    this.dataReady = true;
    console.log('Datos cargados:', this.currentOrders())

    // Actualizar el tab activo basado en el orderCode actual
    this.updateActiveTab();

    // Si hay hash en la URL, hacer scroll suave al elemento
    if (this.orderCode) {
      setTimeout(() => this.scrollToOrder(this.orderCode));
    }
  }

  private updateActiveTab() {
    if (!this.orderCode) return;

    const encontradoActual = this.currentOrders().find(
      (order: any) => order.order_code === this.orderCode
    );

    console.log("encontradoActual",encontradoActual);

    if (encontradoActual) {
      this.activeTab = 'current';
      return;
    }

    // Si no está, busca en campaña anterior
    console.log(this.previousOrders())
    const encontradoAnterior = this.previousOrders().find(
      (order: any) => {
        console.log(order.order_code, this.orderCode)
        return order.order_code == this.orderCode
      }
    );

    console.log("encontradoAnterior",encontradoAnterior);

    if (encontradoAnterior) {
      this.activeTab = 'previous';
    }
  }

  ngOnDestroy() {
    // Limpiar suscripciones para evitar memory leaks
    this.dataLoadedSubscription.unsubscribe();
  }


  ngAfterViewInit() {

    this.route.fragment.subscribe(async (fragment: any) => {
        this.orderCode = fragment;
        
        // Si los datos ya están listos, actualizar el tab y hacer scroll
        if (this.dataReady && this.orderCode) {
          this.updateActiveTab();
          setTimeout(() => this.scrollToOrder(this.orderCode));
        }
    });
  }


  previousOrders() {
    return this.reporteDePedidosService.orders.filter((order: any) => {
      return order.campaing_current == false
    })
  }

  currentOrders() {
    return this.reporteDePedidosService.orders.filter((order: any) => {
      return order.campaing_current == true
    })
  }

  getCountryNameByCode(countrycode: string): string {
    return countries.find(z => z.code == countrycode)?.name || "";
  }

  async openPedidos($event:Event) {

    if(this.authService.isStaff()){
      $event.preventDefault()
    }

  }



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

  private scrollToOrder(orderCode: string) {
    const target = document.getElementById(orderCode);
    if (target) {
      const headerOffset = 94; // altura del header sticky en px
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  }
}
