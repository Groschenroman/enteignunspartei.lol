import { IExpropriation } from "./expropriation.interface";

export interface IStateExpropriationsByYear {
  year: number;
  expropriations: IExpropriation[];
  affected: string[];
  coalitionParties?: string[];
  ministryOfTransport: string; // ministry leading party
}
