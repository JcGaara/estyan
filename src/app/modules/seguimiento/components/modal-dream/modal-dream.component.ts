import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { SeguimientoService } from '../../services/seguimiento.service';

@Component({
    selector: 'app-modal-dream',
    templateUrl: './modal-dream.component.html',
    styleUrls: ['./modal-dream.component.scss'],
    standalone: false
})
export class ModalDreamComponent {

  public Dream="0"
  public dreamKey="0"
  public dreamDescription=""
  public dreamList:any =[]

  saving = false;
  savingDisable = true;

  constructor(
    public activeModal: NgbActiveModal, public seguimientoService : SeguimientoService, public personalGroupService :GrupoPersonalService,
    public dataLayerService:DataLayerService,
    public parametersService: ParametersService
    ) {
      this.dreamKey=this.seguimientoService.seguimientoData.milestoneDreamKey
      this.dreamDescription= this.seguimientoService.seguimientoData.milestoneDreamDescription
      const parameters: any = this.parametersService.parameters || [];
      this.dreamList = parameters.filter((param: any) => param.group === 'MY_DREAM')
     
    }

    closeModal($event:Event): void {
      $event.preventDefault();
      this.activeModal.dismiss();
    }
  
    submit(dreamForm: any) {
      if (!dreamForm.valid) {
        return;
      }

      this.dataLayerService.logEvent("event_click_cambiar_sueno",this.dreamDescription,"/mi-campanha-actual/editar_sueno",);

      this.seguimientoService.saveDream(this.dreamKey,this.dreamDescription).subscribe({
        next: (response:any) => {
         
          const { status } = response;
          if (status === 200) {
            this.seguimientoService.seguimientoData.milestoneDreamDescription =this.dreamDescription
            this.seguimientoService.seguimientoData.milestoneDreamKey= this.dreamKey

            let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.SEGUIMIENTO_DATA);
            if (jsonData != '') {
             let data = JSON.parse(jsonData)
             data.milestoneDreamDescription=this.dreamDescription
             data.milestoneDreamKey =this.dreamKey
              LocalStorageService.SetLocalStorage(StorageKeys.SEGUIMIENTO_DATA,JSON.stringify(data));
            }

            
            this.activeModal.dismiss();
          }
        },
        error: (e) => {
          console.log(e);
        },
        complete: () => {
        }
      }
      );

    }

    onRadioChange(event:any){
      this.dreamDescription=event.target.parentElement.querySelector("label").innerText;
      this.savingDisable = this.dreamKey === this.seguimientoService.seguimientoData.milestoneDreamKey;
    }
}
