import { Component, ElementRef, Input, OnInit, SimpleChanges } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-public-sale-bar',
    templateUrl: './public-sale-bar.component.html',
    styleUrls: ['./public-sale-bar.component.scss'],
    standalone: false
})
export class PublicSaleBarComponent implements OnInit {

  @Input()  mrm:number=0;
  @Input()  currencySymbol:string= "";
  @Input()  growthGoal:number =0;
  @Input()  saleAmount:number=0;
  @Input()  campaign="";

  widthElement:number=0;
  widthBarElement:number=0;
  totalAmount:number=0;
  
  
  constructor(
    private elRef: ElementRef,
    public authService: AuthService
  ) {

    
  }


  async ngOnInit() {
    this.draw();
     const observer = new ResizeObserver(entries => {
      this.draw();
    });

    observer.observe(this.elRef.nativeElement);
  }


  ngOnChanges(changes: SimpleChanges) {
    this.draw();
  }

  draw(){

    this.elRef.nativeElement.style.display="block";
    this.elRef.nativeElement.style.margin= "30px 0 66px 0";    
    let container= this.elRef.nativeElement.querySelector(".public-sale-bar");
    this.widthElement=container.offsetWidth;
    this.totalAmount = this.growthGoal;


    this.totalAmount = Math.max(this.saleAmount, this.growthGoal, this.mrm);

  
            let rate = this.widthElement/this.totalAmount;
            let rmrPosition = this.mrm*rate;
            let goalPosition= this.growthGoal*rate;
            let barWidth = this.saleAmount*rate;
            
            let bar= this.elRef.nativeElement.querySelector(".public-sale-bar .bar");
            bar.style.width=barWidth+"px" ;

            let mrmElements = this.elRef.nativeElement.querySelectorAll(".public-sale-bar .mrm");
              mrmElements.forEach((element:any) => {
              let label=  element.querySelector(".label");
              element.style.left= rmrPosition+"px";
              if(label){
                  let mrmWidth = label.offsetWidth;
                  if(rmrPosition+mrmWidth >  this.widthElement ){
                      label.classList.remove("right");
                      label.classList.add("left");
                  }else{
                      label.classList.remove("right");
                      label.classList.remove("left");

                      if(mrmWidth/2 >rmrPosition  ){
                        label.classList.remove("left");
                        label.classList.add("right");
                      }else{
                        label.classList.remove("right");
                        label.classList.remove("left");
          
                      }
                  }
              }
              
            });

            
            let goalElements = this.elRef.nativeElement.querySelectorAll(".public-sale-bar .goal");
              goalElements.forEach((element:any) => {
                let label=  element.querySelector(".label");
                if(label){
                  let goalWidth = label.offsetWidth;
                  if(goalPosition+goalWidth >  this.widthElement ){
                      label.classList.add("left");
                      label.classList.remove("right");               
                  }else{
                    label.classList.remove("left");
                    label.classList.remove("right");  
                    if(goalWidth/2 >goalPosition  ){
                      label.classList.remove("left");
                      label.classList.add("right");
                    }else{
                      label.classList.remove("left");
                      label.classList.remove("right");  
                    }   
                  }

  
                }  

              element.style.left= goalPosition+"px";
          });

          let amountElements = this.elRef.nativeElement.querySelectorAll(".public-sale-bar .amount");
            amountElements.forEach((element:any) => {
            let amountWidth = element.offsetWidth;

            if( amountWidth+10 >= barWidth ){
                element.style.left= (barWidth+10)+"px";
              }else{
                element.style.left= (barWidth-amountWidth-10)+"px";
              }
          });

        
  }

  getLocaleID(){

    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-'+countryCode.toUpperCase();
}  

  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

}
