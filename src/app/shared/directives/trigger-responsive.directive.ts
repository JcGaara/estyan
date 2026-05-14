import { Directive, effect, TemplateRef, ViewContainerRef } from '@angular/core';
import { ScreenService } from '../services/iu';

@Directive({
  selector: '[appTriggerResponsive]',
  standalone: true
})
export class TriggerResponsiveDirective {
  constructor(
    private tpl: TemplateRef<unknown>,
    private vcr: ViewContainerRef,
    private screen: ScreenService
  ) {
    effect(() => {
      this.vcr.clear();
      const triggerResponsive = this.screen.isDesktop() ? 'hover' : 'click';
      this.vcr.createEmbeddedView(this.tpl, { $implicit: triggerResponsive });
    });
  }
}
