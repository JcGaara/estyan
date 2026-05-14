import { ISeguimiento } from './seguimiento';

export class SeguimientoDto implements ISeguimiento {
  code: string = '';
  milestoneDream: number = 0;
  milestoneDreamKey = '000';
  milestoneDreamDescription: string = '';
  /*
   * Nuevos atributos para mostrar
   */
  milestoneCurrent: number = 0;
  milestoneDelinquencyRateGoal: number = 0;
  milestoneGoalTrainerDirector: number = 0;
  milestoneImg: string = '';
  milestoneImgIco: string = '';
  milestoneBonusAmount: number = 0;
  // private utils = inject(CommonUtils);
  constructor() {}

  setData(data: ISeguimiento) {
    this.code = data.code;
    this.milestoneDream = data.milestoneDream ? data.milestoneDream : 0;
    this.milestoneDreamDescription = data.milestoneDreamDescription
      ? data.milestoneDreamDescription
      : '';
    this.milestoneDreamKey = data.milestoneDreamKey
      ? data.milestoneDreamKey
      : '';
    /*
     * Nuevos atributos para mostrar
     */
    this.milestoneCurrent = data.milestoneCurrent ?? 0;
    this.milestoneDelinquencyRateGoal = data.milestoneDelinquencyRateGoal ?? 0;
    this.milestoneGoalTrainerDirector = data.milestoneGoalTrainerDirector ?? 0;
    this.milestoneImg = data.milestoneImg ?? '';
    this.milestoneImgIco = data.milestoneImgIco ?? '';
    /*
     *Se agrega para cambiarlo cuando el  back enviue del dato
     */
    this.milestoneBonusAmount = data.milestoneBonusAmount ?? 0;
  }

  getDreamTranslateKey() {
    if (this.milestoneDreamDescription) {
      let dreamDescription = this.milestoneDreamDescription;
      let arrDream = dreamDescription.split(':');
      //let strDream="";
      // let strStarts = '';
      // if (arrDream.length > 1) {
      //   //strDream=arrDream[0];
      //   strStarts = arrDream[1];
      // }
      this.isBono = arrDream[0].includes('Bono');

      // let matches: any = strStarts.match(/(\d+)/);

      // if (matches && matches[0] == 1) {
      if (this.isBono) {
        return 'seguimiento.dreamReward';
      } else {
        return 'seguimiento.dreamTravel';
      }
    }

    return '';
  }
  isBono: boolean = false;
  getDreamDescription() {
    let strDream = '';
    if (this.milestoneDreamDescription) {
      let dreamDescription = this.milestoneDreamDescription;
      let arrDream = dreamDescription.split(':');
      let strDream2 = arrDream[0].split(' ');
      this.isBono = strDream2.includes('Bono');

      if (strDream2.includes('Bono')) {
        strDream = this.milestoneBonusAmount.toString();
      } else {
        if (strDream2.length > 2) {
          strDream = 'a ' + strDream2[0];
        } else {
          if (strDream2.length > 1) {
            strDream = strDream2[0] + ' ' + strDream2[1];
          }
          if (strDream2.length == 1) {
            strDream = 'a ' + strDream2[0];
          }
        }
      }
    }
    return strDream;
  }
  getDreamDescriptionModal() {
    let strDream = '';
    if (this.milestoneDreamDescription) {
      let dreamDescription = this.milestoneDreamDescription;
      let arrDream = dreamDescription.split(':');
      this.isBono = arrDream[0].includes('Bono');
      if (arrDream[0].includes('Bono')) {
        strDream = this.milestoneBonusAmount.toString().trim();
      } else {
        if (arrDream.length > 1) {
          // let space = arrDream[0].includes('El') ? '' : 'a ';
          strDream = 'a ' + arrDream[0];
        }
      }
    }
    return strDream;
  }
}
