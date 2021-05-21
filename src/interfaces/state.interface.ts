import { State } from "src/enums/states.enum";
import { IAnnualStateActions } from "./annual-state-actions.interface";

export interface IState {
  state: State;
  annualActions: IAnnualStateActions[];
}
