import { IStatisticItem } from "./statistic-item.interface";

export interface IStatistics {
  year: string;
  list: IStatisticItem[];
}