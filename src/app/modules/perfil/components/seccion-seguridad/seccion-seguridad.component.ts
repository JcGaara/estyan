import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { PerfilService } from '../../services/perfil.service';
import { ModalConfirmarPasePedidosComponent } from '../modal-confirmar-pase-pedidos/modal-confirmar-pase-pedidos.component';

@Component({
    selector: 'app-seccion-seguridad',
    templateUrl: './seccion-seguridad.component.html',
    styleUrls: ['./seccion-seguridad.component.scss'],
    standalone: false
})
export class SeccionSeguridadComponent implements OnChanges {
  @Input() model:any;
  @Input() isDir:any;
  @Input() isEmployee:any;

  directorOnBehalf:boolean = false;
  isDirector :any ;



  
  constructor(private authService:AuthService,private modalService: NgbModal, public perfilService:PerfilService, public profileService:ProfileService, private parametersService: ParametersService){
    this._setInitialize()
  }

  ngOnInit(): void {
 
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['model'] && changes['model'].currentValue) {
      this._setInitialize()
    }
  }
  _setInitialize(){
    this.directorOnBehalf = this.model?.directorOnBehalf;
    this.isDirector = this.isDir;
  }

  get IS_STAFF(){return this.authService.isStaff();}

  get directorOnBehalfName(){
    let firstName = this.model?.director?.firstName ? this.model?.director?.firstName?.split(' ')[0]: "";
    let lastName =  this.model?.director?.firstSurname ? this.model?.director?.firstSurname?.split(' ')[0]: "";
    return `${ firstName?.toLowerCase()} ${lastName ? lastName?.toLowerCase() : ''}`;

  }

  openModalConfirmarPasePedidos($event: Event) {
    $event.preventDefault();
    if(!this.IS_STAFF){
    const modalRef =  this.modalService.open(ModalConfirmarPasePedidosComponent, { centered: true })
     modalRef.result.then((result) => {
        this.setUpdateOrderPass();
    }, (reason) => {
      this.directorOnBehalf =!this.directorOnBehalf;
    });
    modalRef.componentInstance.directorOnBehalf = !this.directorOnBehalf;
  }
  }


  setUpdateOrderPass() {
    
   this.profileService.setUpdateOrderPass(this.directorOnBehalf).subscribe({
      next: async (response) => {
        //const { data }: any = response.body;
      },
      error: (error) => {
        this.directorOnBehalf =!this.directorOnBehalf;
      }
    });
  }



  get forgotPasswordURL(){

    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x :any)=> x.group == StorageKeys.FP_GROUP).length > 0) {
        let parameter=  this.parametersService.parameters.filter((x:any) => x.group == StorageKeys.FP_GROUP)
        return parameter[0].valueString     
      }
     return ""
  }

  navigateToForgotPassword(event: Event): void {
    if (this.IS_STAFF) {
      event.preventDefault();
    }
  }
}
