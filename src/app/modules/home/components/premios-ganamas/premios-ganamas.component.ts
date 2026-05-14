import { AfterContentChecked, Component, ElementRef, HostListener, Input, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CarouselComponent, OwlOptions } from 'ngx-owl-carousel-o';
import {  Subject } from 'rxjs';
import { Subscription } from 'rxjs/internal/Subscription';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { COMPONENTS_MAYA_MICAMPANIA, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalDetallePremiosGanamasComponent } from '../modal-detalle-premios-ganamas/modal-detalle-premios-ganamas.component';
import { ProfileService } from 'src/app/modules/layout/profile.service';




@Component({
    selector: 'app-premios-ganamas',
    templateUrl: './premios-ganamas.component.html',
    styleUrls: ['./premios-ganamas.component.scss'],
    standalone: false
})
export class PremiosGanamasComponent implements OnInit, OnDestroy,AfterContentChecked {

  @ViewChild('tabPremiosGanamas') tabPremiosGanamas!: ElementRef;
  @Input() campaign: string = "";
  @Input() isModal: boolean = false;
  @ViewChildren('carouselRef') carouselsRef!: QueryList<CarouselComponent>;

  @ViewChild('premiosganamascarrousel') carouselContainer!: ElementRef;

  public levels: any = []
  public currentAwards: any = []
  public currentLevelValue = 0
  public currentLevelThreshold = 0
  public selectedLevelValue = 0
  public selectedThreshold = 0
  private lastUpdateSubscription: Subscription | undefined;
  public isDesktop = false;
  public isLoaded = false;

  optionsPremios: OwlOptions = {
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
    navText: ['<i class="icon-arrow-left">', '<i class="icon-arrow-right">'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 1
      },
      940: {
        items: 1
      }
    },

  }

  private unsubscribe$ = new Subject<void>();
  
  constructor(public homeService: HomeService,
    public lastUpdateService: LastUpdateService,
    public appConfig: AppConfig,
    public translate: TranslateService,
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService,
    private dataLayerService: DataLayerService,
    public parametersService: ParametersService ,
    private modalService: NgbModal,
    public profileService: ProfileService,
  ) {
  }

  async ngOnInit() {
    this.checkScreenSize();
    this.clearData();
       //let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.PREMIO_GANAMAS_DATA) || "{}";

        //if ( jsonData === "{}") {
          this.homeService.getDataPremiosGanamasBackEnd().subscribe({
            next: (response) => {
              let { data }: any = response.body;
              if (response.status == 200) {
                this.homeService.dataPremiosGanamas =data ;
                LocalStorageService.SetLocalStorage(StorageKeys.PREMIO_GANAMAS_DATA, JSON.stringify(data));
                this.initialize()
              }
            },
            error: (e) => {
              this.homeService.dataPremiosGanamas = []
             
              console.log(e);
            },
          })
        /*} else {
          this.homeService.getDataPremiosGanamasLocalStorage()
          this.initialize()
        }
          */
  }

  ngAfterContentChecked() {
    this.scrollCurrentTab()
  }

  ngOnDestroy(): void {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }
  }

  initialize() {
    this.levels = this.getlevels()
    this.currentLevelValue = this.getCurrentLevelValue()
    this.selectedLevelValue = this.currentLevelValue;
    this.currentLevelThreshold = this.getCurrentLevelAmount(this.currentLevelValue);
    this.selectedThreshold = this.currentLevelThreshold;
    this.currentAwards = this.getAwards(this.currentLevelValue);
    this.isLoaded = true;
  }

  clearData() {
    this.homeService.dataPremiosGanamas = [];
  }

  get currencySymbol() {
    const parameters: any = this.parametersService.parameters || [];
    if (parameters && parameters.find((param: any) => param.key === 'CurrencySymbol')) {
      return parameters.find((param: any) => param.key === 'CurrencySymbol').valueString;
    }
    return ""
  }

  scrollCurrentTab() {
    const contenedorEl: any = document.querySelector(".nav-tabs-two.premios-ganamas")
    if (contenedorEl) {
      let activeButton = document.querySelector(".nav-link.active")
      if (activeButton) {
        let activeTab: any = activeButton.closest("li")
        const contenedorLeft = contenedorEl!.scrollLeft;
        const contenedorRight = contenedorLeft + contenedorEl.offsetWidth;
        const elementoLeft = activeTab.offsetLeft;
        const elementoRight = elementoLeft + activeTab.offsetWidth;

        if (elementoLeft < contenedorLeft || elementoRight > contenedorRight) {
          contenedorEl.scrollLeft = activeTab.offsetLeft;
        }
      }
    }
  }

  getTabLabel(level: any) {
    let label = "Nivel " + level;
    if (level == "0") {
      label = "Nivel Especial";
    }
    return label
  }

  getMyCurrentLevelGanamas(): string {
    if (this.levels.length === 0) {
        return ''; // Retorna vacio si no hay elementos en 'levels'
    }
    
    // Tomamos el primer o el último elemento dependiendo de tu elección
    // En este caso, vamos a tomar el primer elemento
    return this.levels[0].myCurrentLevelGanamas;
  }

  getCurrentLevelValue(): number {
    let currentLevelValue = 1;
    let myCurrentLevelGanamas = this.getMyCurrentLevelGanamas();

    if (myCurrentLevelGanamas=='' || myCurrentLevelGanamas==null) {
      myCurrentLevelGanamas = '0'; // Si es vacio, forzamos que intente conseguir el nivel siguiente
    }

    let intLevel = parseInt(myCurrentLevelGanamas, 10); // Convertimos a entero
    currentLevelValue = intLevel;

    while (intLevel < this.getMaxLevel()) {
        intLevel++;

        // Comprobamos si 'intLevel' existe en 'this.levels'
        const levelExists = this.levels.some((level: any) => level.levelAwardProduct === intLevel.toString());

        if (levelExists) {
            currentLevelValue = intLevel;
            break; // Salimos del bucle si encontramos el nivel
        }
    }
    

    return currentLevelValue;
  }

  getCurrentLevelAmount(levelValue: any) {
    let currentLevelAmount = 0
    this.levels.forEach((level: any) => {
      if (level.levelAwardProduct == levelValue) {
        currentLevelAmount = level.threshold
        return currentLevelAmount
      } else {
        return currentLevelAmount
      }
    })
    return currentLevelAmount
  }

  setCurrentAwards($event: Event, level: any) {
    this.currentAwards = []
    this.currentAwards = this.getAwards(level)
    this.selectedLevelValue = level
    this.selectedThreshold = this.getCurrentLevelAmount(level)

    //let strLevel = level==0 ? "Especial" : level.toString()

    this.dataLayerService.logEvent("event_click_premios_Gana_Mas", "Nivel_"+level, "/inicio");
  }

  getMaxLevel() {
    
    let maxLevel="0"

    if(this.getlevels().length>0)
    {
        maxLevel = this.getlevels().reduce(
          (prev, current) => {
            return prev.levelAwardProduct > current.levelAwardProduct ? prev.levelAwardProduct : current.levelAwardProduct
          }
        )
    }
    
    return parseInt(maxLevel)
  }

  getAwards(level: any) {
    return this.homeService.dataPremiosGanamas.filter((award: any) => {
      return award.levelAwardProduct == level
    })
  }

  getlevels() {
    const objetosUnicos = new Map();
    this.homeService.dataPremiosGanamas = this.homeService.dataPremiosGanamas.map((objeto: any) => {
      objeto["levelAwardProduct"] = objeto["levelAwardProduct"].replace(/^0/, '0');
      return objeto;
    });

    this.homeService.dataPremiosGanamas.forEach((objeto: any) => {
      const key = objeto["levelAwardProduct"] + '|' + objeto["threshold"] + objeto["myCurrentLevelGanamas"];
      if (!objetosUnicos.has(key)) {
        objetosUnicos.set(key, objeto);
      }
    });
    return Array.from(objetosUnicos.values());
  }

  productURL(data: any) {

    const countryCode = this.authService.getCountryCode();
    //this.homeService.getCurrentCampaignFromLocalStorage();
    const year = this.homeService.currentcampaign?.year.toString() || '';
    const campaign = this.homeService.currentcampaign?.campaign.toString().padStart(2, '0') || '';

    return this.homeService.getImageProductLink(countryCode, year, campaign, data.productCode);
  }

  get isCEMS() {
      
    try {
      return (parseInt(this.profileService.userDataStorage.rank) > 40);
    } catch (error) {
      return false;
    }
  }

  get isEmployee() {
    return this.profileService.userData.isEmployee ?? false;
  }

  openModalDetalle($event:Event, level:any, campaign:any,index:any,data: any ){
    $event.preventDefault();

    this.dataLayerService.logEvent("event_click_premios_gana_mas_detalle",data[parseInt(index)].productName, "/inicio");

    if(this.isModal)
      return;
    
    const modalRef = this.modalService.open(ModalDetallePremiosGanamasComponent, { 
      centered: true,
      windowClass: 'modal-976'
    });
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.index = index;
    modalRef.componentInstance.level = level;
    modalRef.componentInstance.campaign = campaign;

   
  }


  handleImageError(event: Event) {
    let img = event.target as HTMLImageElement
    img.src = '../../../../../assets/v3/images/no-imagen.svg';
  }

  downloadImage($event: Event, awardProduct: any, clickTarget?: any): void {
    $event.preventDefault();
    $event.stopPropagation();

    if (!this.homeService.currentcampaign) {
      return;
    }

    const finalImageUrl = this.productURL(awardProduct);

    if (!finalImageUrl) {
      console.warn('No se pudo obtener la URL de la imagen');
      return;
    }

    // Usar el servicio para descargar la imagen
    this.homeService.downloadImage(finalImageUrl).subscribe({
      next: (response) => {
        const blob = response.body;
        if (blob) {
          this.triggerDownload(blob, awardProduct, finalImageUrl);
        } else {
          console.error('La respuesta del servidor no contiene un blob válido');
        }
      },
      error: (e) => {
        console.error('Error al descargar imagen desde el servicio:', e);
      }
    });
  }

  private getFileExtensionFromUrl(url: string): string {
    try {
      // Extraer la extensión de la URL
      // Ejemplo: https://example.com/image.jpg -> jpg
      // Ejemplo: https://example.com/image.png?param=value -> png
      const urlPath = url.split('?')[0]; // Remover query parameters
      const extension = urlPath.split('.').pop()?.toLowerCase() || 'jpg';
      
      // Validar que sea una extensión de imagen válida
      const validExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg'];
      if (validExtensions.includes(extension)) {
        return extension;
      }
      
      // Si no es válida, retornar jpg por defecto
      return 'jpg';
    } catch (error) {
      console.error('Error al extraer extensión de URL:', error);
      return 'jpg';
    }
  }

  private triggerDownload(blob: Blob, awardProduct: any, imageUrl?: string): void {
    // Crear un objeto URL temporal para el blob
    const blobUrl = window.URL.createObjectURL(blob);
    
    // Obtener la extensión del archivo
    let extension = 'jpg'; // Por defecto
    
    // Intentar obtener la extensión desde la URL si está disponible
    if (imageUrl) {
      extension = this.getFileExtensionFromUrl(imageUrl);
    } else {
      // Si no hay URL, intentar desde el tipo MIME del blob
      const mimeExtension = blob.type.split('/')[1];
      if (mimeExtension) {
        // Mapear tipos MIME a extensiones
        const mimeToExt: { [key: string]: string } = {
          'jpeg': 'jpg',
          'jpg': 'jpg',
          'png': 'png',
          'gif': 'gif',
          'webp': 'webp',
          'bmp': 'bmp',
          'svg+xml': 'svg'
        };
        extension = mimeToExt[mimeExtension] || 'jpg';
      }
    }
    
    const fileName = `${awardProduct.productCode || 'premio'}.${extension}`;
    
    // Crear un enlace temporal para descargar la imagen
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.setAttribute('download', fileName); // Asegurar el atributo download
    link.style.display = 'none';
    link.style.visibility = 'hidden';
    
    // Agregar al DOM antes de hacer click
    document.body.appendChild(link);
    
    // Disparar el click para iniciar la descarga
    link.click();
    
    // Limpiar después de un delay más largo para asegurar que la descarga inicie
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
      window.URL.revokeObjectURL(blobUrl);
    }, 200);

    // Registrar el evento en dataLayer
    this.dataLayerService.logEvent("event_click_premios_gana_mas_descargar", awardProduct.productName, "/inicio");
  }


  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    let tabs = document.querySelectorAll(".tab-pane");
    tabs.forEach((tab) => {
      tab.classList.add("show-pane")
    })
    this.checkScreenSize(); // Recalcula la variable al redimensionar
  }

  checkScreenSize(): void {
    console.log("window.innerWidth",window.innerWidth);
    this.isDesktop = window.innerWidth >= 1024; // Calcula el estado
  }

  openVerMisPremios(): void {


    this.dataLayerService.logEvent("event_click_premios_gana_mas", "Ver mis premios", "/inicio");

    const currentDomain = window.location.origin;
    let urlCurrentCampaign = `${currentDomain}/#/mi-campanha-actual`;
    const url = urlCurrentCampaign + '#' + COMPONENTS_MAYA_MICAMPANIA.APP_PREMIOS_DEL_GANAMAS;
    window.location.href = url;
  }

  get showStock() {
    const parameters: any = this.parametersService.parameters || [];
    if (parameters && parameters.find((param: any) => param.key === 'SHOW_STOCK'))  {
      return parameters.find((param: any) => param.key === 'SHOW_STOCK').valueBoolean;
    }
    return false
  }

  checkMostrarPocasUnidades(stock: number, maximum: number): boolean {
    if(stock==null || maximum==null || maximum==0){
      return false;
    }
    const parameters: any = this.parametersService.parameters || [];
    if (parameters && parameters.find((param: any) => param.key === 'STOCK_MINIMO')) {
      let porcentajePocasUnidades = parameters.find((param: any) => param.key === 'STOCK_MINIMO').value;

      let porcentaje = (stock / maximum);
      return porcentaje < porcentajePocasUnidades;
    }
    return false
  }

}
