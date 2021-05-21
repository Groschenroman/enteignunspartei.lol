import { IAnnualTotalActions } from "./annual-total-actions.interface";
import { IState } from "./state.interface";

export interface IDb {
  states: IState[];
  annualTotals: IAnnualTotalActions[]
}
