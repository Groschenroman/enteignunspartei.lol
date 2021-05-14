import { ActionStatus } from "@/enums/action-status.enum";

export interface IAction {
  amount: number;
  status: ActionStatus;
  validity: string;
}