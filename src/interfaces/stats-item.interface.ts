import { State } from "src/enums/states.enum";
import { IAction } from "./action.interface";

export interface IStatsItem {
  state: State;
  actions: IAction[];
  affected: string[];
}
