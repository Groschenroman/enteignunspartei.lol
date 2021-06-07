import { Status } from "src/enums/action-status.enum";

export interface IExpropriation {
  amount?: number;
  amountNote?: string;
  status: Status;
  validity: string;
}
