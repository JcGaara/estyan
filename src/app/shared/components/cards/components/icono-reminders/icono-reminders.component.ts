
import { HomeService } from '../../../../../modules/home/home.service';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { TranslateService } from '@ngx-translate/core';
import { StorageKeys,CardTypes } from 'src/app/shared/utils/Constantes';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
@Component({
    selector: 'app-icono-reminders',
    templateUrl: './icono-reminders.component.html',
    styleUrls: ['./icono-reminders.component.scss'],
    standalone: false
})
export class IconoRemindersComponent {
  mostrar:any = 0;
  modal:any=0;
  @Input() status: any;
  @Input() rank: any;
  @Input() wasContacted: any ;
  @Input() code: any ;
  @Input() phone: any ;
  @Input() gender: any ;
  @Input() name: any ;
  @Input() firstName: any ;
  @Input() knownAs: any;
  @Input() cardType: any;
  @Input() titleCode: any
  @Output() contacted: EventEmitter<any> = new EventEmitter();
  constructor(public HomeService:HomeService, public authService: AuthService, public _dataLayerService:DataLayerService,public translateService:TranslateService,private modalService: NgbModal){}

  get favoriteName(){

    if(this.knownAs?.trim()){
      return this.knownAs;
    }
    
    if(this.firstName?.trim()){
      let fistName = this.firstName.split(" ")[0];
      return fistName;
    }
    
    return ""  
  }

  openModal(content: any, $event:Event){
    $event.preventDefault();

    if (this.authService.isStaff()){
      return;
    }

    if(!this.wasContacted){
        this.modal =  this.modalService.open(content, { centered: true, size:'sm' });
    }
  }

  changeIcono( $event:Event){
    $event.preventDefault();
    this.modal.close('Ok click')
   
    this.mostrar = 1;
    this._dataLayerService.logEventCardWhts("event_click_compartir", "Contactar_Compartir", this.phone, this.name, "/inicio/recordatorios",this.code);

   

    this.HomeService.SendIconWhatsApp(this.code,CardTypes.REMINDERS).subscribe({
      next: (response) => {
        this.HomeService.removeRemider(this.code);
        this.contacted.emit(null);
      },
      error: (e) => {
        console.log(e);
      }
    });

    this.getWhatsAppMessage();

  }

  getWhatsAppMessage() {
 
    

    let favoriteName="";
    favoriteName = this.knownAs;

    if(! this.knownAs?.trim()){
      favoriteName= this.firstName.split(" ")[0];
    }

    let params = {
      knownAs: favoriteName,
      titleCode: this.titleCode
    }

    if(this.cardType==7){

      this.translateService.get(StorageKeys.REMINDER_BIRDDAY_WHATSAPP_TEXT_I18N_KEY, params).subscribe((res: string) => {
        /*
        if (navigator.share) {
          try {
             navigator.share({
              title: 'Compartir',
              text: res
            });
           
          } catch (error) {
            console.error('Error al compartir:', error);
          }
        } else {
          alert('La funcionalidad de compartir no está soportada en este navegador.');
        }*/
        
        let url = StorageKeys.getWhatAppLink(this.phone, res);
  
        if(url){
          let link = document.createElement('a');
          CommonUtils.handleClickRedirect(link, url);
          window.URL.revokeObjectURL(url);
          link.remove();
        }
  
      });
    }

    if(this.cardType==8){

      this.translateService.get(StorageKeys.REMINDER_PROMOTION_WHATSAPP_TEXT_I18N_KEY, params).subscribe((res: string) => {
        /*
        if (navigator.share) {
          try {
             navigator.share({
              title: 'Compartir',
              text: res
            });
           
          } catch (error) {
            console.error('Error al compartir:', error);
          }
        } else {
          alert('La funcionalidad de compartir no está soportada en este navegador.');
        }*/

        
        let url = StorageKeys.getWhatAppLink(this.phone, res);
  
        if(url){
          let link = document.createElement('a');
          CommonUtils.handleClickRedirect(link, url);
          window.URL.revokeObjectURL(url);
          link.remove();
        }
  
      });

    }

  }

  public get isStaff(){
    return this.authService.isStaff();
  }

}

