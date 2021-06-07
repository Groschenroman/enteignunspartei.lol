import { IAnnualTotalExpropriations } from "./annual-total-expropriations.interface";
import { IState } from "./state.interface";

export interface IDb {
  states: IState[];
  annualTotals: IAnnualTotalExpropriations[]
}
