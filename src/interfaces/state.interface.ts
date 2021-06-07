import { IStateExpropriationsByYear } from "./state-expropriations-by-year.interface";

export interface IState {
  name: string;
  code: string;
  coordinates: [number, number];
  expropriationsByYear: IStateExpropriationsByYear[];
}
