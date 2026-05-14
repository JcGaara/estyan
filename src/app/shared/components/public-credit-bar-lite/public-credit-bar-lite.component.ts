import { Component, ElementRef, Input, OnInit, SimpleChanges } from '@angular/core';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-public-credit-bar-lite',
    templateUrl: './public-credit-bar-lite.component.html',
    styleUrls: ['./public-credit-bar-lite.component.scss'],
    standalone: true
})
export class PublicCreditBarLiteComponent implements OnInit {

  @Input() currencySymbol: string = "";
  @Input() totalCredit: number = 0;
  @Input() usedCredit: number = 0;
  @Input() creditAvaliable: number = 0;

  widthElement: number = 0;
  widthBarElement: number = 0;
  totalAmount: number = 0;

  constructor(
    private elRef: ElementRef,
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

  draw() {
    this.elRef.nativeElement.style.display = "block";
    // this.elRef.nativeElement.style.margin = "30px 0 66px 0";
    let container = this.elRef.nativeElement.querySelector(".public-sale-bar");
    this.widthElement = container.offsetWidth;
    this.totalAmount = this.totalCredit;

    this.totalAmount = Math.max(
      this.usedCredit, 
      this.creditAvaliable,
      this.totalCredit
      );


    let rate = this.widthElement / this.totalAmount;
    // let rmrPosition = this.mrm * rate;
    //let totalCreditWidth = this.totalCredit * rate;
    let useCreditWidth = this.usedCredit * rate;
    let creditAvaliableWidth = this.creditAvaliable * rate;

    let bar = this.elRef.nativeElement.querySelector(".public-sale-bar .bar");
    bar.style.width = useCreditWidth + "px";

    let bar2 = this.elRef.nativeElement.querySelector(".public-sale-bar .bar2");
    bar2.style.width = creditAvaliableWidth + "px";

    // let goalElements = this.elRef.nativeElement.querySelectorAll(".public-sale-bar .goal");
    // goalElements.forEach((element: any) => {
    //   let label = element.querySelector(".label");
    //   if (label) {
    //     let goalWidth = label.offsetWidth;
    //     if (goalPosition + goalWidth > this.widthElement) {
    //       label.classList.add("left");
    //       label.classList.remove("right");
    //     } else {
    //       label.classList.remove("left");
    //       label.classList.remove("right");
    //       if (goalWidth / 2 > goalPosition) {
    //         label.classList.remove("left");
    //         label.classList.add("right");
    //       } else {
    //         label.classList.remove("left");
    //         label.classList.remove("right");
    //       }
    //     }


    //   }

    //   element.style.left = goalPosition + "px";
    // });

    // let amountElements = this.elRef.nativeElement.querySelectorAll(".public-sale-bar .amount");
    // amountElements.forEach((element: any) => {
    //   let amountWidth = element.offsetWidth;

    //   if (amountWidth + 10 >= barWidth) {
    //     element.style.left = (barWidth + 10) + "px";
    //   } else {
    //     element.style.left = (barWidth - amountWidth - 10) + "px";
    //   }
    // });


  }

  getLocaleID() {

    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }

}
