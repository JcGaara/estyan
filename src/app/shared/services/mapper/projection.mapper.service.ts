import { Injectable } from '@angular/core';
import { GoalResponse } from '../../models/define-goal-response';
import { StorageKeys } from '../../utils/Constantes';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

@Injectable({
  providedIn: 'root',
})
export class ProjectionMapperService {

  getOptionsModalLogro(): NgbModalOptions {
    return { windowClass: 'modalnew-440', centered: true, keyboard: false }
  }

  getOptionsModalMeta(): NgbModalOptions {
    return { windowClass: 'modal-edit', backdrop: true, keyboard: false, centered: true }
  }

  getOptionsModalConfirm(): NgbModalOptions {
    return {  windowClass: 'modalnew-430', centered: true }
  }

  validateShowModalLogroFirstLoad(inData: GoalResponse, inRank: number, inIsUrlCamp: boolean, inSaleGv: number): boolean {
    if (inRank < StorageKeys.RANK_DIR_JNR) return false;
    if (!inIsUrlCamp) return false;
    if (inData.goalReached) return false;
    if (inData.projectedSale === 0) return false;
    if (inData.projectedSale > inSaleGv) return false;
    return true;
  }

}
