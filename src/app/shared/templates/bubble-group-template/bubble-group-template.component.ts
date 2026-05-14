import { ActivatedRoute } from '@angular/router';
import { Component, computed, ElementRef, EventEmitter, inject, input, Input, output, Output, signal, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { NgClass } from '@angular/common';
import { ScreenService } from '../../services/iu';

@Component({
  selector: 'app-bubble-group-template',
  imports: [NgbAccordionModule, NgClass],
  templateUrl: './bubble-group-template.component.html',
  styleUrls: ['./bubble-group-template.component.scss'],
  standalone: true
})
export class BubbleGroupTemplateComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly translate = inject(TranslateService);
  private readonly screenService = inject(ScreenService);

  showHeaderOld = input<boolean>(true);
  titleIcon = input<string>("");
  title = input<string>("");
  titleValue = input<string>("");
  isGanancia = input<boolean>(false);
  onToggle = output<boolean>();
  onLoadIcon = output<void>();

  titleIconUrl = computed(() => this.titleIcon() ? `/cards/${this.titleIcon()}.png` : '');
  @Input() public Titulo: string = '';
  @Input() public SubTitulo: string = '';
  @Input() public Collapsed: boolean = false;
  @Input() public urlHeader: string = '';
  @Input() public TagComponent: string = '';
  @Output() onOpen: EventEmitter<void> = new EventEmitter();

  @ViewChild('myElement') myElementRef: ElementRef | undefined;
  public elementId: string = "";

  countFragmentCollapse = signal(0);

  hideChevron = computed(() => this.screenService.isDesktop());
  isCollapsed = computed(() => ((this.countFragmentCollapse() && this.countFragmentCollapse() > 0) ? false : !this.screenService.isDesktop()));

  onShow() {
    this.onOpen.emit();
    this.onToggle.emit(true);
  }

  onHidden() {
    this.onToggle.emit(false);
  }

  ngAfterViewInit() {
    this.onToggle.emit(this.screenService.isDesktop());

    this.route.fragment.subscribe(async (fragment: any) => {
      //this.elementId = fragment;
      if (fragment != null || fragment != undefined) {
        this.CollapseComponent(fragment);
      }
    });
  }

  public CollapseComponent(elementId: any) {
    if (this.TagComponent == elementId) {
      window.scrollTo({ top: 200, behavior: 'smooth' });
      setTimeout(() => {
        const yOffset = 131;
        const yPosition = this.myElementRef?.nativeElement.getBoundingClientRect().top + window.scrollY - yOffset;
        this.scrollPosition(yPosition).then(() => {
          setTimeout(() => {
            this.countFragmentCollapse.update(val => val + 1);
          });
        });
      }, 400);
    }
    // else {
    //   setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 400);
    // }
  }

  private scrollPosition(yPosition: number, timeout = 700): Promise<void> {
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

  get wrapTitle(): boolean {
    const title1 = this.translate.instant('home.bubbles.personalGroupSales.title.1');
    const title2 = this.translate.instant('home.bubbles.personalGroupSales.title.2');
    const title3 = this.translate.instant('home.bubbles.personalGroupSales.title.3');

    return this.Titulo === title1 || this.Titulo === title2 || this.Titulo === title3;
  }

  onIconLoad() {
    this.onLoadIcon.emit();
  }

  onIconError() {
    this.onLoadIcon.emit();
  }

}
