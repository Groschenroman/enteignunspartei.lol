import { IAction } from "./action.interface";

export interface IAnnualStateActions {
  year: number;
  actions: IAction[];
  affected: string[];
  coalitionParties?: string[];
  ministryOfTransport: string; // ministry leading party
}
