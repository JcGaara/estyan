import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgbTooltip, NgbTooltipConfig } from '@ng-bootstrap/ng-bootstrap';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-public-sale-bar-lite',
    templateUrl: './public-sale-bar-lite.component.html',
    styleUrls: ['./public-sale-bar-lite.component.scss'],
    standalone: false
})
export class PublicSaleBarLiteComponent implements OnInit, OnChanges,AfterViewInit {

  @Input() isUserDirSenior  :boolean= false
  @Input() currencySymbol: string = "";
  @Input() totalAmount: number = 0;
  @Input() bar1Amount: number = 0;
  @Input() bar2Amount: number = 0;
  @Input() bar3Amount: number = 0;
  @Input() campaign = "";
  @Input() toolTipOpen = "";

  @Output() tooltipOpened = new EventEmitter<string>();
  @Output() tooltipHidden = new EventEmitter<string>();



  toollTipMessage=" ";
  toollTipElementwidth=0;


  isTolltio1Open: boolean = false;
  isTolltio2Open: boolean = false; 
  isTooltip3Open: boolean = false;


  widthElement: number = 0;
  widthBarElement: number = 0;

  @ViewChild('t1', { static: false }) tooltip1!: NgbTooltip;
  @ViewChild('t2', { static: false }) tooltip2!: NgbTooltip;
  @ViewChild('t3', { static: false }) tooltip3!: NgbTooltip;

  constructor(
    private elRef: ElementRef,
    config: NgbTooltipConfig
  ) {

    config.placement = 'bottom auto';
    config.triggers = 'click';

  }
  
  async ngOnInit() {

  }

  ngAfterViewInit() {
    this.draw();
    const observer = new ResizeObserver(entries => {
      this.draw();
    });

    observer.observe(this.elRef.nativeElement);
  }



  get isSomeTooltipOpen(){
    return this.isTolltio1Open || this.isTolltio2Open || this.isTooltip3Open;
  }

  ngOnChanges(changes: SimpleChanges) {
    this.draw();

    if (changes['toolTipOpen'] ) {




        const toolTipToOpen = changes['toolTipOpen'].currentValue;
       
        switch (toolTipToOpen) {
           
                 
            case 'bar1':
                this.openToolTip1(new MouseEvent('click'));
                break;
            case 'bar2':
                this.openToolTip2(new MouseEvent('click'));
                break;
            case 'bar3':
                this.openToolTip3(new MouseEvent('click'));
                break;
            
            case 'closeBar1':
                this.openToolTip1Close(new MouseEvent('click'));
                break;
                case 'closeBar2':
                  this.openToolTip2Close(new MouseEvent('click'));
                  break;    
                  case 'closeBar3':
                    this.openToolTip3Close(new MouseEvent('click'));
                    break;         
            default:
                break;
        }
    }
}

  draw() {
    this.elRef.nativeElement.style.display = "block";
    let container = this.elRef.nativeElement.querySelector(".public-sale-bar");
    this.widthElement = container.offsetWidth;

    let rate = this.widthElement / this.totalAmount;

    let barWidth = this.bar1Amount * rate;
    let bar2Width = this.bar2Amount * rate;
    let bar3Width = this.bar3Amount * rate;

    let barTooltip1 = this.elRef.nativeElement.querySelector(".bar-tooltip1");
    let barTooltip2 = this.elRef.nativeElement.querySelector(".bar-tooltip2");
    let barTooltip3 = this.elRef.nativeElement.querySelector(".bar-tooltip3");

    let bar = this.elRef.nativeElement.querySelector(".public-sale-bar .bar");
    let bar2 = this.elRef.nativeElement.querySelector(".public-sale-bar .bar2");
    let bar3 = this.elRef.nativeElement.querySelector(".public-sale-bar .bar3");

    if(bar==null){
      return;
    }

    bar.style.width = barWidth + "px";
    bar2.style.width = bar2Width + "px";
    bar3.style.width = bar3Width + "px";


    if(this.isUserDirSenior){
      bar.classList.remove("red");
      bar.classList.add("primary-90");
      bar2.classList.add("primary-70");
      bar2.classList.remove("soft-red");
      bar3.classList.add("primary-50");
    }



    let bars = [
      { element: bar, tooltipElement :barTooltip1, width: barWidth},
      { element: bar2,tooltipElement :barTooltip2, width: bar2Width },
      { element: bar3, tooltipElement :barTooltip3,width: bar3Width }
    ];

    bars.sort((a, b) => b.width - a.width);

    
    bars[0].element.style.zIndex = "8";
    bars[0].tooltipElement.style.width ="1px";
    
    
    
    bars[1].element.style.zIndex = "9";
    bars[1].tooltipElement.style.width ="1px";
    
    
    
    bars[2].element.style.zIndex = "10";
    bars[2].tooltipElement.style.width ="1px";



      if (bars[0].width === bars[1].width && bars[1].width === bars[2].width) {
        
        bars[0].tooltipElement.style.marginLeft = "0px";
        bars[1].tooltipElement.style.marginLeft = "0px";
        bars[2].tooltipElement.style.marginLeft = "0px";
    } else {
        // Caso en que los widths son diferentes
        if (bars[0].width > bars[1].width) {
            bars[0].tooltipElement.style.marginLeft = bars[1].width + "px";
        } else {
            bars[0].tooltipElement.style.marginLeft = bars[2].width + "px";
        }
    
        bars[1].tooltipElement.style.marginLeft = bars[2].width + "px";
    }
  
  }

  getLocaleID() {

    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }

  openToolTip1(event: MouseEvent) {
    if(this.isUserDirSenior){
     
    if (this.tooltip1) {
      this.tooltip3.close();
      this.tooltip2.close();
      this.tooltip1.open(); // Abre el tooltip manualmente
      this.isTolltio1Open = true;
      this.tooltipOpened.emit('bar1');
    }

  }
  }


  openToolTip1Close(event: MouseEvent) {
    this.tooltip1.close();
  }

  openToolTip2(event: MouseEvent) {
    if(this.isUserDirSenior){

    if (this.tooltip2) {
      this.tooltip1.close();
      this.tooltip3.close();
      this.tooltip2.open(); // Abre el tooltip manualmente
      this.isTolltio2Open = true;
      this.tooltipOpened.emit('bar2');
    }
  }
  }

  openToolTip2Close(event: MouseEvent) {
    this.tooltip2.close();
  }

  openToolTip3(event: MouseEvent) {
    if(this.isUserDirSenior){
   
    if (this.tooltip3) {
      this.tooltip1.close();
      this.tooltip2.close();
      this.tooltip3.open(); // Abre el tooltip manualmente
      this.isTooltip3Open = true;
      this.tooltipOpened.emit('bar3');
    }
  }
  }

  openToolTip3Close(event: MouseEvent) {
    this.tooltip3.close();
  }

  onTooltipHidden1(){

    this.isTolltio1Open = false;
    
    if(!this.isSomeTooltipOpen){
    this.tooltipHidden.emit('bar1');
    }
  }

  onTooltipHidden2(){
    this.isTolltio2Open = false;  
 
    if(!this.isSomeTooltipOpen){
    this.tooltipHidden.emit('bar2');
    }
  }

  onTooltipHidden3(){
    this.isTooltip3Open = false;

    if(!this.isSomeTooltipOpen){
    this.tooltipHidden.emit('bar3');
    }
  }


  public get isMobile(){
    return StorageKeys.detectMob();
  }

  

}
