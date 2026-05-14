import { Component, HostListener, OnDestroy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HomeResponseDto } from 'src/app/shared/models/home-response-dto';
import { BackService } from 'src/app/shared/services/back.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { CardTypes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';

@Component({
    selector: 'app-view-retener',
    templateUrl: './view-retener.component.html',
    styleUrls: ['./view-retener.component.scss'],
    standalone: false
})
export class ViewRetenerComponent implements OnDestroy {
  CardTypes = CardTypes;
  isStickyActive = false;
  public winningStartQty =0;
  public inactiveRetainQty: number = 0
  public lblSubTitle = "";

  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();
  
  constructor(
    public homeService: HomeService,
    public personalGroupService: GrupoPersonalService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService
    
  ) {

    this.backService.showBack = true;
    
  }


  @HostListener('window:scroll')
  checkScroll() {

   
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      this.isStickyActive = window.scrollY >= triggerPosition;
    }
  }
  
  async ngOnInit(){
      
    this.homeService.searchTerm = ""; 
    this.homeService.step = 0

    this.homeService.getDataRetener();

    this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {      
       
      this.homeService.dataHome$.subscribe(dataHome => {
        if (dataHome) {
          this.fillData(dataHome);
        }
      });
      if (res.lastUpdateChange) {
          await this.homeService.getHomeDataBackend();
        }else{
          this.homeService.getHomeDataFromLocalStorageOrBackend();
        }
    });
    
  }

  ngOnDestroy(): void {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }
  }

  private fillData(data: HomeResponseDto) {
    this.winningStartQty = data.cards.winningStartQty;
    this.inactiveRetainQty = data.cards.inactiveRetainQty;

    const contador = this.inactiveRetainQty - this.winningStartQty;

    let lblContador = "home.cards.retener.detalle.tieneRegistros.description.var1.singular";
    let lblVar2 = "home.cards.retener.detalle.tieneRegistros.description.var2.singular";
    let lblVar3 = "home.cards.retener.detalle.tieneRegistros.description.var3.singular";
    if(contador>1){
      lblContador = "home.cards.retener.detalle.tieneRegistros.description.var1.plural";
      lblVar2 = "home.cards.retener.detalle.tieneRegistros.description.var2.plural";
      lblVar3 = "home.cards.retener.detalle.tieneRegistros.description.var3.plural";
    }
    
    if(contador>=1){
      this.translate.get(lblContador, {contador: contador}).subscribe((res: string) => {
        this.translate.get(lblVar2).subscribe((res2: string) => {
          this.translate.get(lblVar3).subscribe((res3: string) => {
            let params = {
              lblContadorConsultoras: res,
              lblVuelvan: res2,
              lblDisfruten: res3,
            }
        
            this.translate.get(StorageKeys.RETAIN_TIENE_REGISTROS_TEXT_I18N_KEY, params).subscribe((res: string) => {
              this.lblSubTitle = res;
            });
          });
        });
      });
    }else{
      this.translate.get("home.cards.firstorder5.description").subscribe((res: string) => {
        this.lblSubTitle = res;
      });
    }
  }

  onBack() {
    this.backService.back();
  }
}
