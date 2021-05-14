import { ActionStatus } from "src/enums/action-status.enum";

export interface IAction {
  amount?: number;
  amountNote?: string;
  status: ActionStatus;
  validity: string;
}
