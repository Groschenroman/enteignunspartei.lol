import { IAction } from "./action.interface";

export interface IAnnualStateActions {
  year: number;
  actions: IAction[];
  affected: string[];
  parties?: string[];
}
