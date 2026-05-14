import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class QuadrantMapperService {
  isSalesGoalMet(gv: number, salesGoal: number): boolean {
    return !!salesGoal && gv >= salesGoal;
  }

  isPpedGoalMet(pped: number, ppedGoal: number): boolean {
    return pped >= ppedGoal;
  }

  isExtraBonusMet(pped: number, ppedGoal: number, extraBonus: number): boolean {
    return !!extraBonus && this.isPpedGoalMet(pped, ppedGoal) && pped > ppedGoal;
  }

  calculateTotalBonus(gv: number, pped: number, salesGoal: number, ppedGoal: number, bonus: number, extraBonus: number): number {
    const isWinSale = this.isSalesGoalMet(gv, salesGoal);
    const isWinPped = this.isPpedGoalMet(pped, ppedGoal);
    const isWinExtra = this.isExtraBonusMet(pped, ppedGoal, extraBonus);

    const baseBono = isWinSale && isWinPped ? bonus : 0;
    const extraBono = isWinExtra ? extraBonus : 0;
    return baseBono + extraBono;
  }
}
