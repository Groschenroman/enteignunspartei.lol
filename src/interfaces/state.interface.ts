import { State } from "src/enums/states.enum";
import { IAnnualActions } from "./annual-actions.interface";

export interface IState {
  state: State;
  annualActions: IAnnualActions[];
}
