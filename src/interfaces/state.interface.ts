import { IAnnualStateActions } from "./annual-state-actions.interface";

export interface IState {
  name: string;
  code: string;
  coordinates: [number, number];
  annualActions: IAnnualStateActions[];
}
