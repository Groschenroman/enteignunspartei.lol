import { IAction } from "./action.interface";

export interface IAnnualActions {
  year: string;
  actions: IAction[];
  affected: string[];
}
