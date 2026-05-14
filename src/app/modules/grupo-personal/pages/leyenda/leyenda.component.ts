import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { GrupoPersonalService } from '../../services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ToastService } from '../../../layout/components/toast/toast.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { AppConfig } from 'src/app/app.config';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { BackService } from 'src/app/shared/services/back.service';


@Component({
    selector: 'app-leyenda',
    templateUrl: './leyenda.component.html',
    styleUrls: ['./leyenda.component.scss'],
    standalone: false
})
export class LeyendaComponent implements OnInit, OnDestroy {

  public isCollapsedColores = true
  public isCollapsedAbreviaturas = true;
  public isCollapsedGrupoPersonal = true;

  constructor(
    private router: Router,
    public dataLayerService: DataLayerService,
    public toastService: ToastService,
    public translate: TranslateService,
    public authService: AuthService,
    public personalGroupService: GrupoPersonalService,
    public appConfig: AppConfig,
    public lastUpdateService: LastUpdateService,
    public backService: BackService
    ) {
    

    this.backService.showBack = true;
  }

  async ngOnInit() {
    
  }

  returnHome() {
    this.router.navigate(["/grupo-personal"])
  }

  ngOnDestroy(): void {
  }

  
  onBack() {
    this.backService.back();
  }

  isStickyActive = false;

  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      this.isStickyActive = window.scrollY >= triggerPosition;
    }
  }

  eventClickQueSignificanLosColores() {
    this.dataLayerService.logEvent("event_click_desplegable", "Que signfica los colores", "/grupo_personal/leyenda");
  }
  eventClickQueSignificanLasAbreviaturas() {
    this.dataLayerService.logEvent("event_click_desplegable", "Que signfica las abreviaturas", "/grupo_personal/leyenda");
  }
  eventClickQueSignificanQueEsGrupoPersonal() {
    this.dataLayerService.logEvent("event_click_desplegable", "Que es grupo personal", "/grupo_personal/leyenda");
  }

}
