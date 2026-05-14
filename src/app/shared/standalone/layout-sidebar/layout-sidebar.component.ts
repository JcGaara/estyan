import { Component, computed, inject, input, signal } from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { BreadcrumbComponent } from "../breadcrumb/breadcrumb.component";
import { IBreadCrumd, ICampaingKey } from "../../models/ui";
import { HomeFooterComponent } from "src/app/modules/home/components/home-footer/home-footer.component";
import { NgxTranslateModule } from "src/app/modules/translate/translate.module";
import { filter } from "rxjs";
import { ScreenService } from "../../services/iu";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LayoutCampaingService } from "../../services/iu/layout-campaing.service";

@Component({
  selector: 'app-layout-sidebar',
  imports: [BreadcrumbComponent, HomeFooterComponent, NgxTranslateModule],
  templateUrl: './layout-sidebar.component.html',
  styleUrls: ['./layout-sidebar.component.scss'],
  standalone: true
})

export class LayoutSidebarComponent {
  readonly router = inject(Router);
  readonly screenService = inject(ScreenService);
  readonly layoutCampaingService = inject(LayoutCampaingService);

  inCampaings = input<ICampaingKey[]>([]);
  inBread = input<IBreadCrumd[]>([]);
  inLayout = input<'camp' | 'detail'>('camp');
  inShowSticky = input<boolean>(false);
  isStickyActive = signal(false);
  isUrlAllowed = signal(true);
  isStickyActiveCampaign = false;
  campaignsSize: any[] = [];

  setPaddingDetailAside = computed(() => this.layoutCampaingService.stickyActive() && this.inLayout() === 'detail' && this.inShowSticky());

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe(() => {
      this.isUrlAllowed.set(!(this.router.url.includes("/listado-deuda")));
    });
  }

  isHideAsideViewDeuda = computed(() => !this.isUrlAllowed() && this.screenService.isMobile());
  showAside = computed(() => !this.isHideAsideViewDeuda());

  redirectTo(pos: number) {
    if(pos) window.history.go(-pos);
    else this.router.navigateByUrl("/inicio");
  }
}