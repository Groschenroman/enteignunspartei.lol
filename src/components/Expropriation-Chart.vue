<template>
  <h4 class="max-w-6xl mx-auto font-semibold text-xl mt-16 px-5">
    Enteignungen in Deutschland von 2009 bis 2020
  </h4>
  <div id="column-chart" style="height: 70vh; width: 90vw"></div>
  <div class="max-w-6xl mx-auto text-center text-sm text-gray-500">
    Quelle: Bundesministerium für Verkehr und digitale Infrastruktur
    <span class="whitespace-nowrap"
      >(<a
        href="/Antwort-BMVI-Enteignungen-2009-2020.pdf"
        target="_blank"
        title="Auflistung des BMVI über Enteignungsverfahren in Deutschland von 2009 bis 2020"
        class="text-secondary underline hover:no-underline"
        download
        >PDF Download</a
      >)</span
    >
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
// Chart
import {
  ColumnChart,
  ColumnChartOptions,
  BoxSeriesData,
} from "@toast-ui/chart";
import { IAnnualTotalActions } from "src/interfaces/annual-total-actions.interface";

@Options({
  props: {
    annualTotals: Array,
  },
})
export default class ExpropriationChart extends Vue {
  annualTotals!: IAnnualTotalActions[];
  chart!: ColumnChart;

  mounted(): void {
    this.initChart();
  }

  unmounted(): void {
    this.chart.destroy();
  }

  public get annualTotalsAverage(): number {
    const amount = this.annualTotals?.map(
      (annualTotal: IAnnualTotalActions) => annualTotal.total
    ).length;
    const sum = this.annualTotals?.reduce(
      (totalsSum: number, currentTotal: IAnnualTotalActions) => {
        return (totalsSum += currentTotal.total);
      },
      0
    );
    return Math.floor(sum / amount);
  }

  private initChart(): void {
    const el = document.getElementById("column-chart") as HTMLElement;
    const categories = this.annualTotals?.map(
      (annualTotal: IAnnualTotalActions) => `${annualTotal.year}`
    );
    const finished = {
      name: "Abgeschlossen",
      data: this.annualTotals?.map(
        (annualTotal: IAnnualTotalActions) => annualTotal.finished
      ),
    };
    const ongoing = {
      name: "Nicht abgeschlossen",
      data: this.annualTotals?.map(
        (annualTotal: IAnnualTotalActions) => annualTotal.ongoing
      ),
    };
    const series = [finished, ongoing];
    const data = {
      categories,
      series,
    } as BoxSeriesData;
    const options = {
      chart: {
        width: "auto",
        height: "auto",
      },
      series: {
        stack: {
          type: "normal",
        },
        dataLabels: {
          visible: true,
          formatter: (value) => `${value}`,
          anchor: "center",
          stackTotal: {
            visible: true,
            formatter: (value) => `Gesamt ${value}`,
          },
        },
      },
      responsive: {
        animation: {
          duration: 600,
        },
        rules: [
          {
            condition: ({ width: w }) => {
              return w <= 1200;
            },
            options: {
              legend: {
                align: "bottom",
              },
            },
          },
          {
            condition: ({ width: w }) => {
              return w < 690;
            },
            options: {
              series: {
                dataLabels: {
                  stackTotal: {
                    visible: false,
                  },
                },
              },
            },
          },
          {
            condition: ({ width: w }) => {
              return w <= 380;
            },
            options: {
              exportMenu: {
                visible: false,
              },
            },
          },
        ],
      },
      theme: {
        series: {
          colors: ["#00B3CD", "#F7A600"],
        },
      },
      usageStatistics: false,
    } as ColumnChartOptions;
    this.chart = new ColumnChart({ el, data, options });
  }
}
</script>

<style scoped>
#column-chart {
  @apply max-w-6xl;
  @apply mx-auto;
}
</style>
