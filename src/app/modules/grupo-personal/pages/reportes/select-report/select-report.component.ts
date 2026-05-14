import { AfterViewInit, Component, ElementRef, HostListener, Input, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { AppConfig } from "src/app/app.config";
import { AuthService } from "src/app/modules/auth/auth.service";


@Component({
    selector: 'app-select-report',
    templateUrl: './select-report.component.html',
    styleUrls: ['./select-report.component.scss'],
    standalone: false
})

export class SelectReportComponent implements AfterViewInit {

    @Input() labelTitulo : string = "";
    @Input() urlImagen : string= "";
    @Input() public TagComponent: string = '';
    @Input() public urlRedirect: string = '';

    public  elementId : string = "";
    @ViewChild('myElement') myElementRef: ElementRef | undefined;

    public  scrollWindowsY : number = 0;
    isStaff :boolean = false;

    @HostListener('window:scroll', ['$event'])
    onScroll(event: Event) {
      const element = event.target as HTMLElement;
      const currentScrollTop = element.scrollTop;
      console.log('Current scroll position:', currentScrollTop);
    }

  constructor(
      public translate: TranslateService,
      public appConfig: AppConfig,
      private route: ActivatedRoute,
      private authService: AuthService, 
  ) { 
      this.isStaff= this.authService.isStaff();

  }
  

   ngAfterViewInit() {

    this.route.fragment.subscribe(async (fragment: any) => {
        //this.elementId = fragment;
        if(fragment !=null || fragment!=undefined)
        {
          this.CollapseComponent(fragment);
        }
    });
  }

  public CollapseComponent(elementId:any){

      if (this.TagComponent == elementId) {
        const yOffset = 57;
        const yPosition = this.myElementRef?.nativeElement.getBoundingClientRect().top - yOffset;
        this.scrollPosition(yPosition);
      }else{
        setTimeout(() => {window.scrollTo({ top: 0, behavior: 'smooth' }); }, 400);
      }  
  }

  private scrollPosition(yPosition:number, timeout = 700): Promise<void> {
    return new Promise((resolve, reject) => {
      const intervalTime = 100;
      let elapsedTime = 0;
  
      const interval = setInterval(() => {
        window.scrollTo({ top: yPosition, behavior: 'smooth' });

        if ((elapsedTime += intervalTime) >= timeout) {
          clearInterval(interval);
          resolve();
        }
      }, intervalTime);
    });
  }

}