import { State } from "@/enums/states.enum";
import { IAction } from "./action.interface";

export interface IStatisticItem {
  state: State,
  actions: IAction[];
  affected: string[];
}