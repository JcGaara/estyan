import { Component, computed, inject, Input, model, OnDestroy, OnInit, signal } from '@angular/core';
import { NgbActiveModal, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { GoalResponse, GoalSaveRequest } from 'src/app/shared/models/define-goal-response';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { NoLettersDirective } from 'src/app/shared/directives/nolleter';
import { META } from 'src/app/shared/utils/metasdir.constants';
import { ToastUiService } from 'src/app/shared/services/iu';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { ProjectionService } from 'src/app/shared/services/api';

@Component({
  selector: 'app-modal-edit-meta',
  templateUrl: './modal-edit-meta.component.html',
  styleUrls: ['./modal-edit-meta.component.scss'],
  standalone: true,
  imports: [CommonModule, NotificationComponent, FormsModule, ReactiveFormsModule, ButtonRoundComponent, IconComponent, NgbTooltipModule, NoLettersDirective, NgxTranslateModule],
})
export class ModalEditMeta implements OnInit, OnDestroy {
  private readonly activeModal = inject(NgbActiveModal);
  private readonly projectionService = inject(ProjectionService);
  private readonly detalleService = inject(DetalleService);
  private readonly authService = inject(AuthService);
  private readonly homeService = inject(HomeService);
  private readonly parametersService = inject(ParametersService);
  private readonly toastUiService = inject(ToastUiService);
  private readonly decimalPipe = inject(DecimalPipe);
  private readonly dataLayerService = inject(DataLayerService);
  public readonly utils = inject(CommonUtils);

  dataForm = signal<any[]>([]);
  percentageRetained = signal<number>(0);
  percentageReactivated = signal<number>(0);
  borrar: number = 50;
  validate = signal<boolean>(false);
  
  // VALORES GANANCIA ESTIMADA : SE PUEDEN TRAER DE UN SERVICIO
  private VALOR_UNO: number = META.VALOR_UNO;
  private VALOR_DOS: number = META.VALOR_DOS;
  
  semana_edicion: string = META.SEMANA_1;
  @Input() inSales = 0;
  @Input() dataCampaingKey = "";
  dataRecibida = model<any>('');
  dataRecibidaClone: GoalResponse = {} as GoalResponse;
  disabledReboot = signal(true);
  disabledSave = signal(true);
  loadingSave = signal(false);
  amount1: number = 0;
  // Control de animaciones de ruleta
  spinningInputs = signal<{ [key: string]: 'increment' | 'decrement' | null }>(
    {},
  );
  // Valores anteriores para detectar cambios
  previousValues: { [key: string]: number } = {};
  // Valores anteriores para los textos calculados
  previousCalculatedValues: {
    projectedSale: number;
    estimatedProfit: number;
    actives: number;
  } = {
      projectedSale: 0,
      estimatedProfit: 0,
      actives: 0,
    };
  // Flag para indicar que estamos en una animación sincronizada
  private isSynchronizedAnimation: boolean = false;
  // Referencias a los inputs para animación
  private animationTimeouts: { [key: string]: any } = {};
  // Cola de animaciones para manejar múltiples clics
  private animationQueue: {
    [key: string]: Array<{
      direction: 'increment' | 'decrement';
      oldValue: number;
      newValue: number;
      control: any;
    }>;
  } = {};
  // Estado de animación en progreso
  private animationInProgress: { [key: string]: boolean } = {};
  // Timeouts para detectar cuando el usuario termina de presionar
  private pressTimeouts: { [key: string]: any } = {};
  // Valores iniciales cuando el usuario comienza a presionar
  private pressStartValues: { [key: string]: number } = {};
  // Cache de funciones de easing (optimización de rendimiento)
  private readonly easingFunctions = {
    easeOutQuad: (t: number): number => 1 - (1 - t) * (1 - t),
    easeOutCubic: (t: number): number => 1 - Math.pow(1 - t, 3),
    easeInOutQuad: (t: number): number =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
    easeOutExpo: (t: number): number =>
      t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  };
  // Cache de referencias DOM para evitar búsquedas repetidas
  private domCache: {
    [key: string]: { element?: HTMLElement; wrapper?: HTMLElement };
  } = {};
  // RAF IDs para cancelar animaciones
  private rafIds: { [key: string]: number } = {};
  // formatCurrency(value: number): string {
  //   return new Intl.NumberFormat('es-PE', {
  //     style: 'currency',
  //     currency: 'PEN',
  //   }).format(value);
  // }
  formMeta!: FormGroup;
  // number: any = 1;
  ngOnInit(): void {
    if (this.dataRecibida()?.isProjectionEditable) {
      this.dataLayerService.logEventModal(
        'content_view',
        '/mi-campanha-actual/proyeccion-de-campanha-edit',
        this.detalleService.detail.code,
        this.authService.getCountryCode(),
        this.detalleService.detail.directorTitle,
      );
    } else {
      this.dataLayerService.logEventModal(
        'content_view',
        '/mi-campanha-actual/proyeccion-de-campanha',
        this.detalleService.detail.code,
        this.authService.getCountryCode(),
        this.detalleService.detail.directorTitle,
      );
    }
    this.percentageReactivated.set(
      this.dataRecibida()?.percentage?.find((x: any) => x.key == 'REACTIVADAS')
        ?.value,
    );
    this.percentageRetained.set(
      this.dataRecibida()?.percentage?.find((x: any) => x.key == 'RETENIDAS')
        ?.value,
    );
    this.dataForm.set([
      {
        id: '1',
        label: 'home.bubbles.meta.retenidas',
        name: 'retained',
        span: `${this.percentageRetained()}% de activas `,
      },
      {
        id: '2',
        label: 'Reactivadas',
        name: 'reactivated',
        span: `${this.percentageReactivated()}% de activas `,
      },
      {
        id: '3',
        label: 'Primeros Pedidos',
        name: 'firstOrders',
        span: '',
      }
    ]);

    this.dataRecibidaClone = structuredClone(this.dataRecibida());
    this.formMeta = new FormGroup({
      retained: new FormControl(
        this.dataRecibida().id == null
          ? this.dataRecibida()?.defRetained
          : this.dataRecibida()?.retained,
        [Validators.required, Validators.pattern('^[1-9][0-9]*$')],
      ),
      reactivated: new FormControl(
        this.dataRecibida().id == null
          ? this.dataRecibida()?.defReactivated
          : this.dataRecibida()?.reactivated,
        [Validators.required, Validators.pattern('^[1-9][0-9]*$')],
      ),
      firstOrders: new FormControl(
        this.dataRecibida().id == null
          ? this.dataRecibida()?.defFirstOrders
          : this.dataRecibida()?.firstOrders,
        [Validators.required, Validators.pattern('^[1-9][0-9]*$')],
      ),
      average: new FormControl(
        this.dataRecibida().id == null
          ? this.utils.formatPublicSale(
            this.dataRecibida()?.defAverageRetailSale,
          )
          : this.utils.formatPublicSale(this.dataRecibida()?.averageRetailSale),
        [Validators.required],
      ),
    });
    this.validateDisabledRebbot();

    // Guardar valores iniciales
    this.previousValues = {
      retained: this.formMeta.get('retained')?.value || 0,
      reactivated: this.formMeta.get('reactivated')?.value || 0,
      firstOrders: this.formMeta.get('firstOrders')?.value || 0,
      average: this.formMeta.get('average')?.value || 0,
    };

    // Guardar valores iniciales de los textos calculados
    this.previousCalculatedValues = {
      projectedSale: this.dataRecibida().projectedSale || 0,
      estimatedProfit: this.calcEstimatedProfit() || 0,
      actives: this.dataRecibida().actives || 0,
    };

    // Inicializar los elementos divididos en spans desde el inicio
    // Esto asegura que el formato visual sea consistente antes y después de las animaciones
    // Usar requestAnimationFrame seguido de setTimeout para asegurar que el DOM esté completamente renderizado
    requestAnimationFrame(() => {
      setTimeout(() => {
        // Inicializar projectedSale
        if (this.previousCalculatedValues.projectedSale) {
          this.initializeCharElements(
            'projectedSale',
            this.previousCalculatedValues.projectedSale,
          );
        }
        // Inicializar actives
        if (this.previousCalculatedValues.actives) {
          this.initializeCharElements(
            'actives',
            this.previousCalculatedValues.actives,
          );
        }
        // Inicializar estimatedProfit
        if (this.previousCalculatedValues.estimatedProfit) {
          this.initializeCharElements(
            'estimatedProfit',
            this.previousCalculatedValues.estimatedProfit,
          );
        }
      }, 0); // Sin delay para mejor rendimiento
    });

    this.formMeta.valueChanges.subscribe((res: any) => {
      this.validateChangeInput();
      this.validateDisabledRebbot();

      // Si estamos en una animación sincronizada, solo actualizar valores sin animar
      // Las animaciones ya se están ejecutando desde executeFinalAnimation
      if (this.isSynchronizedAnimation) {
        // Actualizar valores sin animar
        const retained = Number(res.retained) || 0;
        const reactivated = Number(res.reactivated) || 0;
        const firstOrders = Number(res.firstOrders) || 0;
        const average = Number(res.average.replace(/[^\d]/g, '')) || 0;

        const calculatedActives = retained + reactivated + firstOrders;
        const calculatedProjectedSale = calculatedActives * average;

        this.dataRecibida().actives = calculatedActives;
        this.dataRecibida().projectedSale = calculatedProjectedSale;

        // Los valores anteriores ya se actualizaron en executeFinalAnimation
        return;
      }

      // Validar que los valores no excedan 999 antes de realizar cálculos
      const retained = Number(res.retained) || 0;
      const reactivated = Number(res.reactivated) || 0;
      const firstOrders = Number(res.firstOrders) || 0;
      const average = Number(res.average.replace(/[^\d]/g, '')) || 0;

      // Si algún valor excede 999, no realizar cálculos
      if (retained > 999 || reactivated > 999 || firstOrders > 999) {
        return; // Salir sin realizar cálculos
      }

      const oldProjectedSale = this.previousCalculatedValues.projectedSale;
      const oldActives = this.previousCalculatedValues.actives;
      const oldEstimatedProfit = this.previousCalculatedValues.estimatedProfit;

      // Calcular nuevos valores solo si todos los valores son válidos
      const calculatedActives = retained + reactivated + firstOrders;

      const calculatedProjectedSale = calculatedActives * average;

      // Actualizar los valores en dataRecibida
      this.dataRecibida().actives = calculatedActives;
      this.dataRecibida().projectedSale = calculatedProjectedSale; //venta proyectada

      const newProjectedSale = this.dataRecibida().projectedSale;
      const newActives = this.dataRecibida().actives;
      const newEstimatedProfit = this.calcEstimatedProfit();

      // Animar si hay cambios
      // Usar un delay optimizado para dar tiempo a que Angular actualice el DOM
      setTimeout(() => {
        if (oldProjectedSale !== newProjectedSale) {
          this.animateTextElement(
            'projectedSale',
            oldProjectedSale,
            newProjectedSale,
          );
          this.previousCalculatedValues.projectedSale = newProjectedSale;
        }
        if (oldActives !== newActives) {
          this.animateTextElement('actives', oldActives, newActives);
          this.previousCalculatedValues.actives = newActives;
        }
        if (oldEstimatedProfit !== newEstimatedProfit) {
          this.animateTextElement(
            'estimatedProfit',
            oldEstimatedProfit,
            newEstimatedProfit,
          );
          this.previousCalculatedValues.estimatedProfit = newEstimatedProfit;
        }
      }, 0);
    });
    // this.dataRecibida.update((d: any) => ({...d, isProjectionEditable: true})); //borrar
  }

  percentageTooltip = computed(() => this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_GANANCIA && x.key == StorageKeys.PARAMETER_PORCENTAJE_GANANCIA)?.value || 0)
  showAlertSaleDream = computed(() => this.dataRecibida()?.rank == StorageKeys.RANK_DIR_JNR);

  get missing() {
    let def =
      Number(this.dataRecibida()?.projectedSale) -
      Number(this.dataRecibida()?.gp ?? 0);
    return def < 0;
  }

  estimatedProfit2 = computed(
    // () => this.dataRecibida().projectedSale * this.VALOR_UNO * this.VALOR_DOS
    () => this.calcEstimatedProfit(),
  );
  currentCamp = computed(
    () =>
      this.dataRecibida()?.campanings.filter(
        (camp: any) => camp.flagCampaign == 'current',
      )[0],
  );
  previusCamp = computed(
    () =>
      this.dataRecibida()?.campanings.filter(
        (camp: any) => camp.flagCampaign == 'previous',
      )[0],
  );
  // alertCuadrante = computed(() => {return this.dataRecibida()?.projectedSale >= this.dataRecibida().campaignGoal && this.dataRecibida()?.quadrantFirstOrders <= Number(this.formMeta.get('firstOrders')?.value)});

  calcEstimatedProfit(): number {
    if (
      this.dataRecibida()?.projectedSale >= this.dataRecibida().campaignGoal &&
      this.dataRecibida().firstOrders ===
      this.dataRecibida().quadrantFirstOrders
    ) {
      return (
        this.dataRecibida().projectedSale * this.VALOR_UNO * this.VALOR_DOS +
        this.dataRecibida().quadrantBonus
      );
    }
    if (
      this.dataRecibida()?.projectedSale >= this.dataRecibida().campaignGoal &&
      this.dataRecibida().firstOrders > this.dataRecibida().quadrantFirstOrders
    ) {
      return (
        this.dataRecibida().projectedSale * this.VALOR_UNO * this.VALOR_DOS +
        this.dataRecibida().quadrantBonus +
        this.dataRecibida().quadrantBonusExtra
      );
    }
    return this.dataRecibida().projectedSale * this.VALOR_UNO * this.VALOR_DOS;
  }

  btnLogro() {
    this.dataLayerService.logEventModal(
      'event_click_metas_logro',
      '/mi-campanha-actual/proyeccion-de-campanha',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    this.activeModal.close({ action: 'reached', response: null });
  }

  saveMeta(): void {
    this.dataLayerService.logEventModal(
      'event_click_metas_guardar',
      '/mi-campanha-actual/proyeccion-de-campanha-edit',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    this.loadingSave.set(true);
    const auxDataOut = this.buildDataOut;
    this.projectionService.saveGoalService(auxDataOut, this.detalleService.detail.code, this.dataCampaingKey).subscribe({
      next: (resp) => {
        this.loadingSave.set(false);

        if(resp.code=='019'){
          window.location.reload();
        }else{
          this.toastUiService.success('¡Meta guardada con éxito!');
          this.activeModal.close({
            action: 'save',
            response: this.getBuilDataResponse(auxDataOut, resp.data?.toString(), true),
          });
        }        
      },
      complete: () => this.loadingSave.set(false),
      error: () => this.loadingSave.set(false),
    });
  }

  btnReboot() {
    this.dataLayerService.logEventModal(
      'event_click_metas_reiniciar',
      '/mi-campanha-actual/proyeccion-de-campanha-edit',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    this.formMeta.get('retained')?.setValue(this.dataRecibida().defRetained);
    this.formMeta
      .get('reactivated')
      ?.setValue(this.dataRecibida().defReactivated);
    this.formMeta
      .get('firstOrders')
      ?.setValue(this.dataRecibida().defFirstOrders);
    this.formMeta
      .get('average')
      ?.patchValue(
        this.utils.formatPublicSale(this.dataRecibida().defAverageRetailSale),
      );
    this.validate.set(false);
    this.validateDisabledRebbot();
    this.validateChangeInput();
  }

  get getDataNotSave(): {
    dataRequest: GoalSaveRequest;
    dataResponse: GoalResponse;
  } | null {
    // ESTA FUNCION SE CONSUME EN EL COMPOENETE QUE LLAMA A LA MODAL
    return this.disabledSave()
      ? null
      : {
        dataRequest: this.buildDataOut,
        dataResponse: this.getBuilDataResponse(
          this.buildDataOut,
          this.buildDataOut.id!,
          false
        ),
      };
  }

  closeModal(): void {
    this.activeModal.dismiss(this.getDataNotSave);
  }

  get buildDataOut(): GoalSaveRequest {
    return {
      id: this.dataRecibida().id || '',
      retained: this.formMeta.get('retained')?.value,
      reactivated: this.formMeta.get('reactivated')?.value,
      firstOrders: this.formMeta.get('firstOrders')?.value,
      averageRetailSale: this.formMeta
        .get('average')
        ?.value.replace(/[^\d]/g, ''),
      projectedSale: this.dataRecibida().projectedSale,
      estimatedProfit: this.calcEstimatedProfit(),
      actives: this.dataRecibida().actives,
      quadrantFirstOrders: this.dataRecibida().quadrantFirstOrders,
      quadrantBonus: this.dataRecibida().quadrantBonus,
      quadrantBonusExtra: this.dataRecibida().quadrantBonusExtra,
      quadrantGoal: this.dataRecibida().quadrantGoal,
      campaignGoal: this.dataRecibida().campaignGoal,
      defRetained: this.dataRecibida().defRetained,
      defReactivated: this.dataRecibida().defReactivated,
      defFirstOrders: this.dataRecibida().defFirstOrders,
      defAverageRetailSale: this.dataRecibida().defAverageRetailSale,
      countryCode: this.authService.getCountryCode().toUpperCase(),
      consultantCode: this.detalleService.detail.code,
      yearNumber: this.homeService.currentcampaign?.year,
      campaignNumber: this.homeService.currentcampaign?.campaign
        ? this.homeService.currentcampaign.campaign.toString()
        : '',
      dreamGoal: this.dataRecibida().dreamGoal,
      mainStart: this.detalleService.detail.mainStart,
      sales: this.inSales,
    } as GoalSaveRequest;
  }

  getBuilDataResponse(dataOut: GoalSaveRequest, id: string, isPost: boolean): GoalResponse {
    return {
      id: dataOut.id || id,
      retained: dataOut.retained,
      reactivated: dataOut.reactivated,
      firstOrders: dataOut.firstOrders,
      averageRetailSale: dataOut.averageRetailSale,
      projectedSale: dataOut.projectedSale,
      estimatedProfit: dataOut.estimatedProfit,
      actives: dataOut.actives,
      dreamGoal: dataOut.dreamGoal,
      quadrantFirstOrders: dataOut.quadrantFirstOrders,
      quadrantBonus: dataOut.quadrantBonus,
      quadrantBonusExtra: dataOut.quadrantBonusExtra,
      quadrantGoal: dataOut.quadrantGoal,
      campaignGoal: dataOut.campaignGoal,
      defRetained: dataOut.defRetained,
      defReactivated: dataOut.defReactivated,
      defFirstOrders: dataOut.defFirstOrders,
      defAverageRetailSale: dataOut.defAverageRetailSale,
      isProjectionEditable: this.dataRecibidaClone.isProjectionEditable,
      showDreamGoalAlert: this.dataRecibidaClone.showDreamGoalAlert,
      showPersonalSaleAlert: this.dataRecibidaClone.showPersonalSaleAlert,
      showBonoAlert: this.dataRecibidaClone.showBonoAlert,
      goalReachedFileName: this.dataRecibidaClone.goalReachedFileName,
      goalReachedUUID: this.dataRecibidaClone.goalReachedUUID,
      goalReached: this.dataRecibidaClone.goalReached,
      projectionUpdateDate: isPost ? new Date() : this.dataRecibidaClone.projectionUpdateDate,
      modalViewDate: this.dataRecibidaClone.modalViewDate,
      showModalProjectionHome: this.dataRecibidaClone.showModalProjectionHome,
      auxCodeCamp: this.dataRecibidaClone.auxCodeCamp,
      auxFlagCampaign: this.dataRecibidaClone.auxFlagCampaign,
    };
  }

  validateChangeInput() {
    console.log("AAA_clone: ", this.dataRecibidaClone);
    console.log("AAA_formu: ", this.formMeta.getRawValue());
    console.log("AAA_flag1: ", this.dataRecibida()?.projectionUpdateDate);
    console.log("AAA_flag2: ", !!this.dataRecibida()?.projectionUpdateDate);
    console.log("AAA_valid: ", this.dataRecibidaClone.averageRetailSale != (Number(this.formMeta.get('average')?.value?.replace(/[^\d]/g, '')) || 0));
    
    if (
      this.dataRecibidaClone.retained != this.formMeta.get('retained')?.value ||
      this.dataRecibidaClone.reactivated != this.formMeta.get('reactivated')?.value ||
      this.dataRecibidaClone.firstOrders != this.formMeta.get('firstOrders')?.value ||
      this.dataRecibidaClone.averageRetailSale != (Number(this.formMeta.get('average')?.value?.replace(/[^\d]/g, '')) || 0)
    ) {
      this.disabledSave.set(false);
    } else {
      this.disabledSave.set(true);
    }
  }

  validateDisabledRebbot() {
    if (
      this.dataRecibidaClone.defRetained != this.formMeta.get('retained')?.value ||
      this.dataRecibidaClone.defReactivated != this.formMeta.get('reactivated')?.value ||
      this.dataRecibidaClone.defFirstOrders != this.formMeta.get('firstOrders')?.value ||
      this.dataRecibidaClone.defAverageRetailSale != (Number(this.formMeta.get('average')?.value?.replace(/[^\d]/g, '')) || 0)
    ) {
      this.disabledReboot.set(false);
    } else {
      this.disabledReboot.set(true);
    }
  }

  get activas() {
    let arr: number = 0;
    return arr;
  }
  get amountSale() {
    return this.activas * 500;
  }
  onKeyPress(event: KeyboardEvent): boolean {
    const charCode = event.which ? event.which : event.keyCode;

    // Permitir solo números (0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }

    return true;
  }
  onInput(event: Event, inptName: string): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    const control = this.formMeta.get(inptName);

    // Remover caracteres no numéricos
    value = value.replace(/[^\d]/g, '');
    // Remover ceros a la izquierda
    // value = value.replace(/^0+/, '');

    // Si tiene más de 3 dígitos, tomar solo los primeros 3 dígitos
    if (value.length > 3) {
      value = value.substring(0, 3);
    }

    // NO colocar "1" automáticamente aquí - se hará en onBlur si está vacío

    // Si el valor está vacío, permitir que se quede vacío temporalmente
    if (value.length == 0) {
      input.value = '';
      control?.setValue('', { emitEvent: false }); // No emitir evento si está vacío
      return;
    }

    // Convertir a número y validar rango
    const numValue = parseInt(value, 10);

    // Si el valor excede 999, limitarlo a 999
    if (!isNaN(numValue) && numValue > 999) {
      value = '999';
    }

    // Actualizar valor normalmente sin animación (escritura manual)
    const newValue = parseInt(value, 10);
    input.value = value;
    control?.setValue(value, { emitEvent: true });

    // Actualizar valor anterior
    this.previousValues[inptName] = newValue;
  }

  onBlur(event: Event, inptName: string): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    const control = this.formMeta.get(inptName);

    // Remover caracteres no numéricos
    value = value.replace(/[^\d]/g, '');
    // Remover ceros a la izquierda
    value = value.replace(/^0+/, '');
    // value = String(parseInt(value));

    // Si el valor está vacío cuando se pierde el focus, colocar "1"
    if (value.length == 0) {
      value = '1';
      input.value = value;
      control?.setValue(value, { emitEvent: true });
      this.previousValues[inptName] = 1;
    } else {
      // Si tiene más de 3 dígitos, tomar solo los primeros 3 dígitos
      if (value.length > 3) {
        value = value.substring(0, 3);
      }

      // Convertir a número y validar rango
      const numValue = parseInt(value, 10);

      // Si el valor excede 999, limitarlo a 999
      if (!isNaN(numValue) && numValue > 999) {
        value = '999';
      }

      // Actualizar valor
      const newValue = parseInt(value, 10);
      input.value = value;
      control?.setValue(value, { emitEvent: true });
      this.previousValues[inptName] = newValue;
    }
  }
  /**
   * Descompone un string en caracteres individuales
   */
  private splitIntoChars(value: string): string[] {
    return value.split('');
  }

  /**
   * Verifica si un carácter es un dígito numérico
   */
  private isDigit(char: string): boolean {
    return /[0-9]/.test(char);
  }

  /**
   * Compara dos strings y determina qué posiciones cambian
   * Retorna un array de booleanos indicando si cada posición cambió
   * Marca TODOS los dígitos que cambian, no solo los consecutivos desde el final
   * Solo anima dígitos numéricos, los separadores (comas, puntos) se mantienen estáticos
   * Ejemplo: "885" -> "886": solo posición 2 cambia
   *          "885" -> "896": posiciones 1 y 2 cambian, posición 0 se mantiene
   *          "6754600" -> "7654060": TODOS los dígitos cambian (todas las posiciones)
   *          "532,525.00" -> "532,526.00": solo los últimos 2 dígitos cambian
   */
  private getChangedPositions(oldStr: string, newStr: string): boolean[] {
    const oldLen = oldStr.length;
    const newLen = newStr.length;
    const maxLength = Math.max(oldLen, newLen);
    const changed: boolean[] = new Array(maxLength).fill(false);

    // Si las longitudes son diferentes, todos los caracteres cambian
    if (oldLen !== newLen) {
      return changed.fill(true);
    }

    // Comparar TODAS las posiciones y marcar como cambiados TODOS los dígitos que cambian
    // Los separadores (comas, puntos) nunca se marcan como cambiados (se mantienen estáticos)
    for (let i = 0; i < maxLength; i++) {
      const oldChar = oldStr[i] || '';
      const newChar = newStr[i] || '';

      // Si los caracteres son diferentes
      if (oldChar !== newChar) {
        // Si ambos son dígitos, marcar como cambiado
        if (this.isDigit(oldChar) && this.isDigit(newChar)) {
          changed[i] = true;
        }
        // Si uno es dígito y el otro no, marcar como cambiado
        else if (this.isDigit(oldChar) || this.isDigit(newChar)) {
          changed[i] = true;
        }
        // Si ambos son separadores diferentes, no animar (se mantienen estáticos)
        // No hacer nada, changed[i] ya es false
      }
      // Si los caracteres son iguales, no cambiar (changed[i] ya es false)
    }

    return changed;
  }

  /**
   * Calcula el ancho fijo para cada carácter basado en el carácter más ancho
   * Incluye el letter-spacing para mantener el espaciado natural del texto
   */
  private calculateCharWidth(wrapper: HTMLElement): {
    charWidth: number;
    letterSpacing: string;
  } {
    // Caracteres a probar para encontrar el más ancho
    // Incluimos dígitos y separadores comunes
    const testChars = [
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      ',',
      '.',
    ];

    // Obtener estilos del wrapper para aplicar a los elementos de prueba
    const computedStyle = window.getComputedStyle(wrapper);
    const letterSpacing = computedStyle.letterSpacing || 'normal';

    let maxWidth = 0;

    // Probar cada carácter para encontrar el más ancho
    testChars.forEach((char) => {
      const tempSpan = document.createElement('span');
      tempSpan.textContent = char;
      tempSpan.style.cssText =
        'visibility:hidden;position:absolute;display:inline-block;white-space:nowrap;';

      // Aplicar los mismos estilos que los caracteres reales
      tempSpan.style.fontSize = computedStyle.fontSize;
      tempSpan.style.fontFamily = computedStyle.fontFamily;
      tempSpan.style.fontWeight = computedStyle.fontWeight;
      tempSpan.style.letterSpacing = letterSpacing;
      tempSpan.style.fontStyle = computedStyle.fontStyle;

      wrapper.appendChild(tempSpan);
      const charWidth = tempSpan.offsetWidth;
      wrapper.removeChild(tempSpan);

      // Guardar el ancho máximo encontrado
      if (charWidth > maxWidth) {
        maxWidth = charWidth;
      }
    });

    // Si no se encontró ningún ancho (caso improbable), usar un valor por defecto
    return {
      charWidth: maxWidth > 0 ? maxWidth : 10,
      letterSpacing: letterSpacing,
    };
  }

  /**
   * Inicializa un elemento dividiendo su valor en spans individuales desde el inicio
   * Esto asegura que el formato visual sea consistente antes y después de las animaciones
   */
  private initializeCharElements(elementId: string, value: number): void {
    const textElement = document.getElementById(elementId) as HTMLElement;
    if (!textElement) return;

    // El elemento con el id puede ser el wrapper mismo o estar dentro de uno
    let wrapperElement: HTMLElement;
    if (textElement.classList.contains('slot-machine-wrapper')) {
      wrapperElement = textElement;
    } else {
      const wrapper =
        textElement.closest('.slot-machine-wrapper') ||
        textElement.parentElement;
      if (!wrapper) return;
      wrapperElement = wrapper as HTMLElement;
    }

    // Formatear el valor según el tipo de elemento
    let valueStr: string;
    if (elementId === 'actives') {
      valueStr = Math.round(value).toString();
    } else {
      const countryCode = this.authService.getCountryCode().toUpperCase();
      const locale = `es-${countryCode}`;
      valueStr =
        this.decimalPipe.transform(value, '1.2-2', locale) || value.toString();
    }

    // Crear spans para cada carácter sin animación
    const changedPositions = new Array(valueStr.length).fill(false); // Ningún carácter cambió inicialmente
    this.createCharElements(wrapperElement, valueStr, changedPositions);
  }

  /**
   * Crea elementos span para cada carácter con animación individual
   * Cada carácter tiene un ancho fijo para evitar expansión/contracción
   * Mantiene el espaciado natural del texto original
   * Optimizado para mejor rendimiento
   */
  private createCharElements(
    wrapper: HTMLElement,
    value: string,
    changedPositions: boolean[],
  ): HTMLElement[] {
    // Limpiar contenido anterior de manera eficiente
    while (wrapper.firstChild) {
      wrapper.removeChild(wrapper.firstChild);
    }

    // Calcular el ancho fijo para cada carácter
    const { charWidth } = this.calculateCharWidth(wrapper);

    const chars = this.splitIntoChars(value);
    const elements: HTMLElement[] = [];
    const fragment = document.createDocumentFragment(); // Usar fragment para mejor rendimiento

    chars.forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.title = char;
      // Establecer ancho fijo idéntico para TODOS los caracteres para evitar expansión/contracción
      // Usar box-sizing: border-box para asegurar que el ancho sea exacto
      // text-align: center para centrar el contenido dentro del span
      // margin: 0 y padding: 0 para evitar espacios extra
      // letter-spacing: 0 en cada span
      // vertical-align: baseline para mantener la alineación natural
      // line-height: normal para evitar saltos de línea
      span.style.cssText = `display:inline-block;position:relative;will-change:transform,opacity;backface-visibility:hidden;transition:none;width:${charWidth}px;min-width:${charWidth}px;max-width:${charWidth}px;text-align:center;box-sizing:border-box;vertical-align:baseline;margin:0;padding:0;letter-spacing:0;line-height:normal;white-space:nowrap;`;

      // Si el carácter cambió, prepararlo para animación
      if (changedPositions[index]) {
        span.classList.add('digit-changing');
      }

      fragment.appendChild(span);
      elements.push(span);
    });

    wrapper.appendChild(fragment);

    // Asegurar que el wrapper mantenga todo en una línea
    // Eliminar letter-spacing cuando se usan spans individuales para evitar espacios extra
    wrapper.style.whiteSpace = 'nowrap';
    wrapper.style.letterSpacing = '0';
    wrapper.style.lineHeight = 'normal';

    return elements;
  }

  /**
   * Anima un elemento de texto con efecto de máquina tragamonedas (sin cambio de color)
   * Para 'actives' y 'projectedSale' usa animación por dígitos individuales
   */
  private animateTextElement(
    elementId: string,
    oldValue: number,
    newValue: number,
  ): void {
    // Cancelar animación anterior si existe
    if (this.animationTimeouts[elementId]) {
      clearTimeout(this.animationTimeouts[elementId]);
    }

    // Cancelar RAF si existe
    if (this.rafIds[elementId]) {
      cancelAnimationFrame(this.rafIds[elementId]);
      delete this.rafIds[elementId];
    }

    // Usar cache de DOM si existe
    let textElement = this.domCache[elementId]?.element;
    let wrapper = this.domCache[elementId]?.wrapper;

    if (!textElement || !wrapper) {
      textElement = document.getElementById(elementId) as HTMLElement;
      if (!textElement) return;

      const wrapperElement =
        textElement.closest('.slot-machine-wrapper') ||
        textElement.parentElement;
      if (!wrapperElement) return;
      wrapper = wrapperElement as HTMLElement;

      // Guardar en cache
      this.domCache[elementId] = { element: textElement, wrapper };
    }

    // Formatear valores según el tipo de elemento
    let oldValueStr: string;
    let newValueStr: string;

    if (elementId === 'actives') {
      // Sin decimales para activas
      oldValueStr = Math.round(oldValue).toString();
      newValueStr = Math.round(newValue).toString();
    } else {
      // Usar el mismo formato que Angular (number pipe con '1.2-2')
      // Obtener el locale del país
      const countryCode = this.authService.getCountryCode().toUpperCase();
      const locale = `es-${countryCode}`;
      oldValueStr =
        this.decimalPipe.transform(oldValue, '1.2-2', locale) ||
        oldValue.toString();
      newValueStr =
        this.decimalPipe.transform(newValue, '1.2-2', locale) ||
        newValue.toString();
    }

    // Para 'actives' y 'projectedSale', usar animación por dígitos
    if (
      elementId === 'actives' ||
      elementId === 'projectedSale' ||
      elementId === 'estimatedProfit'
    ) {
      this.animateTextElementByDigits(
        wrapper,
        oldValueStr,
        newValueStr,
        elementId,
      );
      return;
    }

    // Para otros elementos, usar animación completa (comportamiento original)
    const originalColor = window.getComputedStyle(textElement).color;

    // Asegurar que el elemento muestre el valor anterior y esté en posición inicial
    textElement.textContent = oldValueStr;
    textElement.style.transition = 'none';
    textElement.style.position = 'relative';
    textElement.style.display = 'inline-block';
    textElement.style.transform = 'translateY(0px)';
    textElement.style.opacity = '1';

    // Usar funciones de easing cacheadas (optimización)
    const easeOutQuad = this.easingFunctions.easeOutQuad;
    const easeOutCubic = this.easingFunctions.easeOutCubic;
    const easeInOutQuad = this.easingFunctions.easeInOutQuad;

    // Animar el valor anterior hacia abajo con fade out (efecto ruleta)
    let startTime: number | null = null;
    const duration = 100; // Duración optimizada para efecto más rápido
    const fadeDuration = 60; // Fade más rápido que el movimiento
    const distance = 35; // Distancia más corta para movimiento más sutil

    const animateOldValue = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const fadeProgress = Math.min((timestamp - startTime) / fadeDuration, 1);

      // Movimiento rápido
      const movementEase = easeOutQuad(progress);
      // Fade MUY rápido para transición limpia
      const fadeEase = easeInOutQuad(fadeProgress);

      const translateY = distance * movementEase;
      const opacity = Math.max(0, 1 - fadeEase);

      textElement.style.transform = `translateY(${translateY}px)`;
      textElement.style.opacity = opacity.toString();

      if (progress < 1) {
        this.rafIds[elementId] = requestAnimationFrame(animateOldValue);
      } else {
        // Cambiar al nuevo valor y posicionarlo SIEMPRE desde arriba
        textElement.textContent = newValueStr;

        // CRÍTICO: El nuevo valor SIEMPRE empieza desde arriba
        textElement.style.transform = `translateY(-${distance}px)`;
        textElement.style.opacity = '0';

        // Sin delay - transición inmediata
        startTime = null;
        const animateNewValue = (timestamp2: number) => {
          if (!startTime) startTime = timestamp2;
          const progress2 = Math.min((timestamp2 - startTime) / duration, 1);
          const fadeProgress2 = Math.min(
            (timestamp2 - startTime) / fadeDuration,
            1,
          );

          // Efecto ruleta: movimiento rápido y directo
          const movementEase2 = easeOutCubic(progress2);
          // Fade MUY rápido para ver el efecto limpio
          const fadeEase2 = easeInOutQuad(fadeProgress2);

          // El nuevo valor viene desde arriba y baja a su posición
          const translateY2 = -distance + distance * movementEase2;
          const opacity2 = fadeEase2;

          textElement.style.transform = `translateY(${translateY2}px)`;
          textElement.style.opacity = opacity2.toString();

          if (progress2 < 1) {
            this.rafIds[elementId] = requestAnimationFrame(animateNewValue);
          } else {
            // Asegurar valores finales exactos
            textElement.style.transform = 'translateY(0px)';
            textElement.style.opacity = '1';

            // Limpiar estilos rápidamente
            setTimeout(() => {
              textElement.style.transition = '';
              textElement.style.position = '';
              textElement.style.display = '';
              textElement.style.transform = '';
              textElement.style.opacity = '';
              textElement.style.color = originalColor;
              delete this.rafIds[elementId];
            }, 10);
          }
        };

        this.rafIds[elementId] = requestAnimationFrame(animateNewValue);
      }
    };

    this.rafIds[elementId] = requestAnimationFrame(animateOldValue);
  }

  /**
   * Obtiene o crea los spans para cada carácter, reutilizando los existentes si están disponibles
   */
  private getOrCreateCharElements(
    wrapper: HTMLElement,
    value: string,
    changedPositions: boolean[],
  ): HTMLElement[] {
    const existingSpans = Array.from(wrapper.children) as HTMLElement[];
    const chars = this.splitIntoChars(value);

    // Si ya existen spans y tienen la misma cantidad de caracteres, reutilizarlos
    if (existingSpans.length === chars.length && existingSpans.length > 0) {
      // Actualizar el contenido de los spans existentes
      existingSpans.forEach((span, index) => {
        span.textContent = chars[index];
        // Asegurar que los estilos se mantengan
        if (!span.style.width) {
          const { charWidth } = this.calculateCharWidth(wrapper);
          span.style.cssText = `display:inline-block;position:relative;will-change:transform,opacity;backface-visibility:hidden;transition:none;width:${charWidth}px;min-width:${charWidth}px;max-width:${charWidth}px;text-align:center;box-sizing:border-box;vertical-align:baseline;margin:0;padding:0;letter-spacing:0;line-height:normal;white-space:nowrap;`;
        }
      });
      return existingSpans;
    }

    // Si no existen o la cantidad cambió, crear nuevos
    return this.createCharElements(wrapper, value, changedPositions);
  }

  /**
   * Anima un elemento de texto por dígitos individuales con efecto de ruleta real
   * Solo anima los dígitos que realmente cambian
   * IMPORTANTE: Reutiliza los spans existentes en lugar de recrearlos
   */
  private animateTextElementByDigits(
    wrapper: HTMLElement,
    oldValueStr: string,
    newValueStr: string,
    elementId: string,
  ): void {
    // Determinar qué posiciones cambiaron
    const changedPositions = this.getChangedPositions(oldValueStr, newValueStr);

    // Si no hay cambios, solo actualizar el contenido sin animación
    if (!changedPositions.some((changed) => changed)) {
      // Actualizar los spans existentes con el nuevo valor
      const existingSpans = Array.from(wrapper.children) as HTMLElement[];
      const newChars = this.splitIntoChars(newValueStr);
      if (existingSpans.length === newChars.length) {
        existingSpans.forEach((span, index) => {
          span.textContent = newChars[index];
        });
      } else {
        // Si la cantidad cambió, recrear
        this.createCharElements(wrapper, newValueStr, changedPositions);
      }
      return;
    }

    // Calcular el ancho necesario basado en el número de caracteres
    const { charWidth } = this.calculateCharWidth(wrapper);
    const maxLength = Math.max(oldValueStr.length, newValueStr.length);
    const calculatedWidth = charWidth * maxLength;

    // Establecer ancho del wrapper basado en el número máximo de caracteres
    // Esto asegura que el ancho se ajuste cuando cambia el número de dígitos
    wrapper.style.width = `${calculatedWidth}px`;
    wrapper.style.minWidth = `${calculatedWidth}px`;

    // Pequeño delay para asegurar que el DOM esté listo y el cálculo esté completo
    requestAnimationFrame(() => {
      // Asegurar que todo permanezca en una línea durante la animación
      wrapper.style.whiteSpace = 'nowrap';
      wrapper.style.letterSpacing = '0';
      wrapper.style.lineHeight = 'normal';

      // Obtener o crear elementos para el valor anterior (reutilizando los existentes)
      const oldElements = this.getOrCreateCharElements(
        wrapper,
        oldValueStr,
        changedPositions,
      );

      // Usar función de easing cacheada
      const easeOutExpo = this.easingFunctions.easeOutExpo;

      // Duración para efecto ruleta
      const duration = 150; // Duración optimizada para efecto más rápido
      const distance = 35; // Distancia por cada número
      let startTime: number | null = null;

      // Primero: Animar el valor anterior hacia abajo
      const animateOldValue = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);

        // Easing con desaceleración
        const ease = easeOutExpo(progress);

        // Animar visualmente los dígitos que cambian (solo movimiento, no cambio de valor)
        // Optimizado: calcular valores una vez y aplicar solo a elementos que cambian
        const translateY = distance * ease;
        const opacity = Math.max(0, 1 - ease);
        const transformValue = `translateY(${translateY}px)`;
        const opacityStr = opacity.toString();

        // Solo actualizar elementos que cambian
        for (let i = 0; i < oldElements.length; i++) {
          if (changedPositions[i]) {
            const element = oldElements[i];
            element.style.transform = transformValue;
            element.style.opacity = opacityStr;
          }
        }

        if (progress < 1) {
          this.rafIds[elementId] = requestAnimationFrame(animateOldValue);
        } else {
          // Obtener o crear elementos para el valor NUEVO (reutilizando los existentes)
          const newElements = this.getOrCreateCharElements(
            wrapper,
            newValueStr,
            changedPositions,
          );

          // Posicionar nuevos dígitos desde arriba (solo los que cambiaron)
          newElements.forEach((element, index) => {
            if (changedPositions[index]) {
              element.style.transform = `translateY(-${distance}px)`;
              element.style.opacity = '0';
            } else {
              // Los que no cambiaron se mantienen en su posición
              element.style.transform = 'translateY(0px)';
              element.style.opacity = '1';
            }
          });

          // Animar nuevos dígitos hacia abajo (valor final correcto)
          startTime = null;
          const animateNewValue = (timestamp2: number) => {
            if (!startTime) startTime = timestamp2;
            const progress2 = Math.min((timestamp2 - startTime) / duration, 1);

            // Easing con desaceleración
            const ease2 = easeOutExpo(progress2);

            // Animar visualmente los dígitos que cambian
            // Optimizado: calcular valores una vez y aplicar solo a elementos que cambian
            const numTurns = 3 + ease2 * 2; // 3-5 vueltas
            const totalDistance = distance * numTurns;
            const currentY = totalDistance * (1 - ease2); // Empieza arriba, baja gradualmente
            const transformValue = `translateY(${-currentY}px)`;
            const opacityValue = ease2.toString();

            // Solo actualizar elementos que cambian (loop optimizado)
            for (let i = 0; i < newElements.length; i++) {
              if (changedPositions[i]) {
                const element = newElements[i];
                element.style.transform = transformValue;
                element.style.opacity = opacityValue;
              }
            }

            if (progress2 < 1) {
              this.rafIds[elementId] = requestAnimationFrame(animateNewValue);
            } else {
              // Asegurar valor final exacto
              newElements.forEach((element, index) => {
                if (changedPositions[index]) {
                  element.style.transform = 'translateY(0px)';
                  element.style.opacity = '1';
                }
              });

              // Limpiar estilos de manera optimizada
              setTimeout(() => {
                // Limpiar solo los elementos que cambiaron
                newElements.forEach((element) => {
                  element.style.transform = '';
                  element.style.opacity = '';
                  element.style.willChange = '';
                  element.style.backfaceVisibility = '';
                  element.style.transition = '';
                });

                // Asegurar que el valor final sea el correcto en los spans
                // Los spans ya están creados y tienen el contenido correcto, solo limpiar estilos
                const finalChars = this.splitIntoChars(newValueStr);
                newElements.forEach((element, index) => {
                  if (index < finalChars.length) {
                    element.textContent = finalChars[index];
                  }
                });

                // Ajustar el ancho del wrapper basado en el número de caracteres del nuevo valor
                // Esto asegura que el ancho se ajuste correctamente cuando crece o disminuye el número
                const { charWidth: finalCharWidth } =
                  this.calculateCharWidth(wrapper);
                const finalLength = newValueStr.length;
                const finalWidth = finalCharWidth * finalLength;

                // Establecer el ancho basado en el número de caracteres actual
                wrapper.style.width = `${finalWidth}px`;
                wrapper.style.minWidth = `${finalWidth}px`;

                // Mantener estilos para que todo permanezca en una línea
                wrapper.style.whiteSpace = 'nowrap';
                wrapper.style.letterSpacing = '0';
                wrapper.style.lineHeight = 'normal';

                delete this.rafIds[elementId];
              }, 15);
            }
          };

          this.rafIds[elementId] = requestAnimationFrame(animateNewValue);
        }
      };

      this.rafIds[elementId] = requestAnimationFrame(animateOldValue);
    });
  }

  /**
   * Anima un input con efecto de máquina tragamonedas
   */
  private animateSlotMachine(
    inputId: string,
    direction: 'increment' | 'decrement',
    oldValue: string | number,
    newValue: string | number,
    control?: any,
    onComplete?: () => void,
  ): void {
    // Validar que los valores no sean undefined o null
    if (
      oldValue === undefined ||
      oldValue === null ||
      newValue === undefined ||
      newValue === null
    ) {
      if (onComplete) onComplete();
      return;
    }

    // Solo cancelar timeouts de color, no las animaciones en progreso
    if (this.animationTimeouts[inputId]) {
      clearTimeout(this.animationTimeouts[inputId]);
      delete this.animationTimeouts[inputId];
    }

    // NO cancelar RAF aquí - las animaciones se encadenan naturalmente
    // Solo cancelar si realmente necesitamos interrumpir (no es el caso con cola)

    // Usar cache de DOM si existe
    let inputElement = this.domCache[inputId]?.element as HTMLInputElement;
    let wrapper = this.domCache[inputId]?.wrapper;

    if (!inputElement) {
      inputElement = document.getElementById(
        String(inputId),
      ) as HTMLInputElement;
      if (!inputElement) {
        if (onComplete) onComplete();
        return;
      }

      wrapper = inputElement.closest('.slot-machine-wrapper') as HTMLElement;
      if (!wrapper) {
        if (onComplete) onComplete();
        return;
      }

      // Guardar en cache
      this.domCache[inputId] = { element: inputElement, wrapper };
    }

    // Convertir valores a string de forma segura
    const oldValueNum = Number(oldValue);
    const newValueNum = Number(newValue);

    // Validar que los valores son números válidos
    if (isNaN(oldValueNum) || isNaN(newValueNum)) {
      if (onComplete) onComplete();
      return;
    }

    const oldValueStr = String(oldValueNum);
    const newValueStr = String(newValueNum);

    // CRÍTICO: Asegurar que el input muestre el valor anterior ANTES de cualquier animación
    // Esto debe hacerse de manera síncrona para evitar que el valor desaparezca
    inputElement.value = oldValueStr;

    // Asegurar que el input esté completamente visible y en posición inicial
    inputElement.style.visibility = 'visible';
    inputElement.style.display = 'block';
    inputElement.style.transform = 'translateY(0px)';
    inputElement.style.opacity = '1';

    const colorStart = direction === 'increment' ? '#28a745' : '#dc3545';
    const colorEnd = '#1c1f28'; // Color negro del texto normal

    // Aplicar color inicial inmediatamente (sin transición para el inicio)
    inputElement.style.transition =
      'transform 0s, opacity 0s, color 0.15s ease-out'; // Solo transición para color (optimizada)
    inputElement.style.color = colorStart;

    // Forzar un reflow para asegurar que el valor se muestre antes de animar
    void inputElement.offsetHeight;

    // Usar funciones de easing cacheadas (optimización)
    const easeOutQuad = this.easingFunctions.easeOutQuad;
    const easeOutCubic = this.easingFunctions.easeOutCubic;
    const easeInOutQuad = this.easingFunctions.easeInOutQuad;

    // Animar el valor anterior hacia abajo con fade out (efecto ruleta)
    let startTime: number | null = null;
    const duration = 100; // Duración optimizada para efecto más rápido
    const fadeDuration = 60; // Fade más rápido que el movimiento
    const distance = 35; // Distancia más corta para movimiento más sutil

    const animateOldValue = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const fadeProgress = Math.min((timestamp - startTime) / fadeDuration, 1);

      // Movimiento rápido
      const movementEase = easeOutQuad(progress);
      // Fade MUY rápido para transición limpia
      const fadeEase = easeInOutQuad(fadeProgress);

      const translateY = distance * movementEase;
      const opacity = Math.max(0, 1 - fadeEase);

      // Mantener transición solo para transform y opacity, no para color durante la animación
      inputElement.style.transition =
        'transform 0s, opacity 0s, color 0.15s ease-out';
      inputElement.style.transform = `translateY(${translateY}px)`;
      inputElement.style.opacity = opacity.toString();

      if (progress < 1) {
        this.rafIds[inputId] = requestAnimationFrame(animateOldValue);
      } else {
        // El control ya tiene el nuevo valor (se actualizó en increment/decrement)
        // CRÍTICO: Cambiar el valor del input al nuevo valor ANTES de posicionarlo
        // Esto debe hacerse de manera síncrona para evitar parpadeos
        inputElement.value = newValueStr;

        // Forzar un reflow para asegurar que el nuevo valor esté en el DOM
        void inputElement.offsetHeight;

        // CRÍTICO: El nuevo valor SIEMPRE empieza desde arriba
        inputElement.style.transform = `translateY(-${distance}px)`;
        inputElement.style.opacity = '0';

        // Sin delay - transición inmediata
        startTime = null;
        const animateNewValue = (timestamp2: number) => {
          if (!startTime) startTime = timestamp2;
          const progress2 = Math.min((timestamp2 - startTime) / duration, 1);
          const fadeProgress2 = Math.min(
            (timestamp2 - startTime) / fadeDuration,
            1,
          );

          // Efecto ruleta: movimiento rápido y directo
          const movementEase2 = easeOutCubic(progress2);
          // Fade MUY rápido para ver el efecto limpio
          const fadeEase2 = easeInOutQuad(fadeProgress2);

          // El nuevo valor viene desde arriba y baja a su posición
          const translateY2 = -distance + distance * movementEase2;
          const opacity2 = fadeEase2;

          inputElement.style.transform = `translateY(${translateY2}px)`;
          inputElement.style.opacity = opacity2.toString();

          if (progress2 < 1) {
            this.rafIds[inputId] = requestAnimationFrame(animateNewValue);
          } else {
            // Asegurar valores finales exactos
            inputElement.style.transform = 'translateY(0px)';
            inputElement.style.opacity = '1';

            // Animar el color suavemente de verde/rojo a negro
            // Activar transición suave para el color
            inputElement.style.transition = 'color 0.15s ease-out';

            // Usar requestAnimationFrame para asegurar que el cambio de color se vea suavemente
            requestAnimationFrame(() => {
              inputElement.style.color = colorEnd; // Transición suave a negro

              // Después de que el color haya cambiado, limpiar estilos
              this.animationTimeouts[inputId] = setTimeout(() => {
                inputElement.style.transform = '';
                inputElement.style.opacity = '';
                inputElement.style.transition = '';
                inputElement.style.color = '';
                inputElement.style.visibility = '';
                this.spinningInputs.update((state) => ({
                  ...state,
                  [inputId]: null,
                }));
                delete this.rafIds[inputId];

                // Asegurar que el input muestre el valor final correcto del control
                if (control) {
                  inputElement.value = String(control.value);
                }

                // Ejecutar callback cuando la animación termine completamente
                // Esto permite que la siguiente animación en la cola comience
                if (onComplete) {
                  onComplete();
                }
              }, 100); // Optimizado para mejor fluidez con múltiples clics
            });
          }
        };

        this.rafIds[inputId] = requestAnimationFrame(animateNewValue);
      }
    };

    this.rafIds[inputId] = requestAnimationFrame(animateOldValue);
  }

  /**
   * Procesa la siguiente animación en la cola
   * Optimizado para manejar múltiples clics rápidos
   */
  private processAnimationQueue(inputId: string): void {
    // Si ya hay una animación en progreso, esperar a que termine
    if (this.animationInProgress[inputId]) {
      return;
    }

    // Si no hay cola, no hacer nada
    if (
      !this.animationQueue[inputId] ||
      this.animationQueue[inputId].length === 0
    ) {
      this.animationInProgress[inputId] = false;
      return;
    }

    // Obtener la siguiente animación de la cola
    const nextAnimation = this.animationQueue[inputId].shift();
    if (!nextAnimation) {
      this.animationInProgress[inputId] = false;
      return;
    }

    // Marcar como en progreso ANTES de iniciar la animación
    this.animationInProgress[inputId] = true;
    this.spinningInputs.update((state) => ({
      ...state,
      [inputId]: nextAnimation.direction,
    }));

    // Ejecutar la animación inmediatamente (sin delay para mejor fluidez)
    // El requestAnimationFrame ya está dentro de animateSlotMachine
    this.animateSlotMachine(
      inputId,
      nextAnimation.direction,
      nextAnimation.oldValue,
      nextAnimation.newValue,
      nextAnimation.control,
      () => {
        // Callback cuando la animación termine completamente
        this.animationInProgress[inputId] = false;

        // Procesar la siguiente animación en la cola inmediatamente
        // Usar requestAnimationFrame para mejor sincronización
        requestAnimationFrame(() => {
          this.processAnimationQueue(inputId);
        });
      },
    );
  }

  /**
   * Ejecuta la animación final cuando el usuario termina de presionar
   * Sincroniza la animación del input con los valores calculados (projectedSale, actives)
   */
  private executeFinalAnimation(controlName: string): void {
    const control = this.formMeta.get(controlName);
    if (!control) return;

    const startValue = this.pressStartValues[controlName];
    // Validar que startValue existe y es un número válido
    if (
      startValue === undefined ||
      startValue === null ||
      isNaN(Number(startValue))
    ) {
      delete this.pressStartValues[controlName];
      return;
    }

    const finalValue = Number(control.value) || 0;

    // Validar que finalValue es un número válido
    if (isNaN(finalValue)) {
      delete this.pressStartValues[controlName];
      return;
    }

    // Si no hay cambio, no hacer nada
    if (startValue === finalValue) {
      delete this.pressStartValues[controlName];
      return;
    }

    // Determinar dirección
    const direction = finalValue > startValue ? 'increment' : 'decrement';

    // Obtener el input element y asegurar que muestre el valor inicial
    const inputElement = document.getElementById(
      controlName,
    ) as HTMLInputElement;
    if (inputElement) {
      // CRÍTICO: Establecer el valor inicial ANTES de animar
      // Asegurar que esté visible y en posición inicial
      const startValueStr = String(startValue);
      inputElement.value = startValueStr;
      inputElement.style.visibility = 'visible';
      inputElement.style.opacity = '1';
      inputElement.style.transform = 'translateY(0px)';
    }

    // CRÍTICO: Calcular los valores nuevos ANTES de iniciar las animaciones
    // Esto permite sincronizar todas las animaciones
    const currentFormValues = this.formMeta.getRawValue();
    const retained = Number(currentFormValues.retained) || 0;
    const reactivated = Number(currentFormValues.reactivated) || 0;
    const firstOrders = Number(currentFormValues.firstOrders) || 0;
    const average = Number(currentFormValues.average) || 0;

    // Calcular valores nuevos con el valor final del input
    const tempFormValues = { ...currentFormValues };
    tempFormValues[controlName] = finalValue;

    const newRetained = Number(tempFormValues.retained) || 0;
    const newReactivated = Number(tempFormValues.reactivated) || 0;
    const newFirstOrders = Number(tempFormValues.firstOrders) || 0;
    const newAverage = Number(tempFormValues.average) || 0;

    // Calcular valores antiguos y nuevos
    const oldActives = retained + reactivated + firstOrders;
    const newActives = newRetained + newReactivated + newFirstOrders;
    const oldProjectedSale = oldActives * average;
    const newProjectedSale = newActives * newAverage;

    // Guardar valores antiguos para la animación
    const oldProjectedSaleValue =
      this.previousCalculatedValues.projectedSale || oldProjectedSale;
    const oldActivesValue = this.previousCalculatedValues.actives || oldActives;
    const oldEstimatedProfitValue =
      this.previousCalculatedValues.estimatedProfit || 0;

    // Actualizar valores en dataRecibida temporalmente para calcular estimatedProfit
    const tempActives = this.dataRecibida().actives;
    const tempProjectedSale = this.dataRecibida().projectedSale;
    const tempFirstOrders = this.dataRecibida().firstOrders;
    this.dataRecibida().actives = newActives;
    this.dataRecibida().projectedSale = newProjectedSale;
    this.dataRecibida().firstOrders = newFirstOrders;
    const newEstimatedProfit = this.calcEstimatedProfit();
    this.dataRecibida().actives = tempActives;
    this.dataRecibida().projectedSale = tempProjectedSale;
    this.dataRecibida().firstOrders = tempFirstOrders;

    // Pequeño delay para asegurar que el DOM esté sincronizado
    requestAnimationFrame(() => {
      // Asegurar nuevamente que el input muestre el valor inicial
      if (inputElement) {
        inputElement.value = String(startValue);
      }

      // Marcar que estamos en una animación sincronizada
      this.isSynchronizedAnimation = true;

      // Sincronizar: Iniciar todas las animaciones al mismo tiempo
      // 1. Animar el input
      this.animateSlotMachine(
        controlName,
        direction,
        startValue,
        finalValue,
        control,
        () => {
          // Limpiar después de la animación
          delete this.pressStartValues[controlName];

          // Actualizar valores finales en dataRecibida
          this.dataRecibida().actives = newActives;
          this.dataRecibida().projectedSale = newProjectedSale;
          // Actualizar firstOrders si es el control que cambió
          if (controlName === 'firstOrders') {
            this.dataRecibida().firstOrders = newFirstOrders;
          }

          // Actualizar valores anteriores
          this.previousCalculatedValues.projectedSale = newProjectedSale;
          this.previousCalculatedValues.actives = newActives;
          this.previousCalculatedValues.estimatedProfit = newEstimatedProfit;

          // Forzar la emisión del evento valueChanges para actualizar el formulario
          // El flag isSynchronizedAnimation evitará que se animen de nuevo
          requestAnimationFrame(() => {
            control.setValue(finalValue, { emitEvent: true });
            // Resetear el flag después de un pequeño delay para permitir que el evento se procese
            setTimeout(() => {
              this.isSynchronizedAnimation = false;
            }, 30);
          });
        },
      );

      // 2. Animar projectedSale y actives simultáneamente con el input
      // Iniciar en el mismo frame para sincronización perfecta
      requestAnimationFrame(() => {
        if (oldProjectedSaleValue !== newProjectedSale) {
          this.animateTextElement(
            'projectedSale',
            oldProjectedSaleValue,
            newProjectedSale,
          );
        }
        if (oldActivesValue !== newActives) {
          this.animateTextElement('actives', oldActivesValue, newActives);
        }
        if (oldEstimatedProfitValue !== newEstimatedProfit) {
          this.animateTextElement(
            'estimatedProfit',
            oldEstimatedProfitValue,
            newEstimatedProfit,
          );
        }
      });
    });
  }

  increment(controlName: string): void {
    const control = this.formMeta.get(controlName);
    if (!control) return;

    // Validar y obtener el valor actual de forma segura
    const controlValue = control.value;
    const currentValue =
      controlValue !== null && controlValue !== undefined && controlValue !== ''
        ? Number(controlValue)
        : 0;

    // Validar que currentValue es un número válido
    if (isNaN(currentValue)) {
      return;
    }

    // Validar límite
    if (currentValue >= 999) return;

    // Si es el primer clic, guardar el valor inicial
    if (
      this.pressStartValues[controlName] === undefined ||
      this.pressStartValues[controlName] === null
    ) {
      this.pressStartValues[controlName] = currentValue;
    }

    const newValue = currentValue + 1;

    // Validar que newValue es válido
    if (isNaN(newValue)) {
      return;
    }

    // Actualizar el valor del control (NO emitir evento todavía para evitar animaciones intermedias)
    control.setValue(newValue, { emitEvent: false });
    this.previousValues[controlName] = newValue;

    // CRÍTICO: Mantener el input mostrando el valor inicial mientras se acumulan los clics
    const inputElement = document.getElementById(
      controlName,
    ) as HTMLInputElement;
    if (inputElement) {
      const startValue = this.pressStartValues[controlName];
      // Validar que startValue existe antes de usarlo
      if (
        startValue !== undefined &&
        startValue !== null &&
        !isNaN(Number(startValue))
      ) {
        inputElement.value = String(startValue);
      } else {
        // Si no hay valor inicial válido, usar el valor actual
        inputElement.value = String(currentValue);
      }
    }

    // Cancelar timeout anterior si existe
    if (this.pressTimeouts[controlName]) {
      clearTimeout(this.pressTimeouts[controlName]);
    }

    // Crear nuevo timeout: cuando el usuario deje de presionar (150ms sin clics - optimizado)
    this.pressTimeouts[controlName] = setTimeout(() => {
      // Ejecutar animación final
      this.executeFinalAnimation(controlName);
      delete this.pressTimeouts[controlName];
    }, 150);
  }

  decrement(controlName: string): void {
    const control = this.formMeta.get(controlName);
    if (!control) return;

    // Validar y obtener el valor actual de forma segura
    const controlValue = control.value;
    const currentValue =
      controlValue !== null && controlValue !== undefined && controlValue !== ''
        ? Number(controlValue)
        : 0;

    // Validar que currentValue es un número válido
    if (isNaN(currentValue)) {
      return;
    }

    // Validar límite
    if (currentValue <= 1) return;

    // Si es el primer clic, guardar el valor inicial
    if (
      this.pressStartValues[controlName] === undefined ||
      this.pressStartValues[controlName] === null
    ) {
      this.pressStartValues[controlName] = currentValue;
    }

    const newValue = currentValue - 1;

    // Validar que newValue es válido
    if (isNaN(newValue)) {
      return;
    }

    // Actualizar el valor del control (NO emitir evento todavía para evitar animaciones intermedias)
    control.setValue(newValue, { emitEvent: false });
    this.previousValues[controlName] = newValue;

    // CRÍTICO: Mantener el input mostrando el valor inicial mientras se acumulan los clics
    const inputElement = document.getElementById(
      controlName,
    ) as HTMLInputElement;
    if (inputElement) {
      const startValue = this.pressStartValues[controlName];
      // Validar que startValue existe antes de usarlo
      if (
        startValue !== undefined &&
        startValue !== null &&
        !isNaN(Number(startValue))
      ) {
        inputElement.value = String(startValue);
      } else {
        // Si no hay valor inicial válido, usar el valor actual
        inputElement.value = String(currentValue);
      }
    }

    // Cancelar timeout anterior si existe
    if (this.pressTimeouts[controlName]) {
      clearTimeout(this.pressTimeouts[controlName]);
    }

    // Crear nuevo timeout: cuando el usuario deje de presionar (150ms sin clics - optimizado)
    this.pressTimeouts[controlName] = setTimeout(() => {
      // Ejecutar animación final
      this.executeFinalAnimation(controlName);
      delete this.pressTimeouts[controlName];
    }, 150);
  }
  // onKeyPressInteger(event: KeyboardEvent): boolean {
  //   console.log(event.target);
  //   const charCode = event.which ? event.which : event.keyCode;
  //   // Permitir solo números (0-9)
  //   if (charCode < 48 || charCode > 57) {
  //     event.preventDefault();
  //     return false;
  //   }

  //   return true;
  // }
  onInputRemoveDecimals(event: Event): void {
    const control = this.formMeta.get('average');

    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Remover todo lo que no sea número
    let newValue = value.replace(/[^\d]/g, '');
    // value = this.removeLeadingZeros(value);

    // Actualizar el valor del formulario
    // const numValue = value ? parseInt(value, 10) : 0;
    // Validar
    if (Number(newValue) <= 0) {
      this.validate.set(true);
    } else {
      this.validate.set(false);
    }
    // console.log(this.utils.formatPublicSale(numValue));

    // Actualizar valor normalmente sin animación (escritura manual)
    // input.value = this.utils.formatPublicSale(numValue);
    if (newValue.length > 1 && newValue === '0') {
      control?.setValue(value);
    }
    control?.setValue(this.utils.formatPublicSale(newValue));

    // // Actualizar valor anterior
    // this.previousValues['average'] = (numValue);
  }

  /**
   * Limpia todos los recursos cuando el componente se destruye
   */
  ngOnDestroy(): void {
    // Cancelar todos los timeouts
    Object.values(this.animationTimeouts).forEach((timeout) => {
      if (timeout) clearTimeout(timeout);
    });
    this.animationTimeouts = {};

    // Cancelar todos los timeouts de presión
    Object.values(this.pressTimeouts).forEach((timeout) => {
      if (timeout) clearTimeout(timeout);
    });
    this.pressTimeouts = {};

    // Cancelar todas las animaciones RAF
    Object.values(this.rafIds).forEach((rafId) => {
      if (rafId) cancelAnimationFrame(rafId);
    });
    this.rafIds = {};

    // Limpiar cache de DOM
    this.domCache = {};

    // Limpiar colas de animación
    this.animationQueue = {};
    this.animationInProgress = {};
    this.pressStartValues = {};
  }
}
