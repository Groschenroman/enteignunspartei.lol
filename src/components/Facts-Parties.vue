<template>
  <h4 class="font-semibold text-2xl mt-12">
    Enteignungen im Jahr 2020 nach Regierungsparteien
  </h4>
  <div id="bar-chart" style="height: 80vh; width: 90vw"></div>
  <div class="text-center text-base text-gray-500">
    Quelle: Bundesministerium für Verkehr und digitale Infrastruktur
    <span class="whitespace-nowrap"
      >(<a
        href="/Antwort-BMVI-Enteignungen-2020-Bundesländer.pdf"
        target="_blank"
        title="Auflistung des BMVI über Enteignungsverfahren in Deutschland 2020 nach Bundesländern"
        class="text-primary underline hover:no-underline"
        download
        >PDF Download</a
      >)</span
    >
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
// Chart
import { BarChart, BarChartOptions, BoxSeriesData } from "@toast-ui/chart";
import { IState } from "src/interfaces/state.interface";
import { IAnnualStateActions } from "src/interfaces/annual-state-actions.interface";
import { IAction } from "src/interfaces/action.interface";

@Options({
  props: {
    states: Array,
  },
})
export default class FactsParties extends Vue {
  states!: IState[];
  chart!: BarChart;
  totalsByState: { [key: string]: number } = {};
  parties = [
    "Union (CDU/CSU)",
    "Bündnis 90/Grüne",
    "SPD",
    "FDP",
    "Freie Wähler",
    "Die Linke",
  ];
  chartData = {
    categories: this.parties,
    series: [],
  } as BoxSeriesData;

  mounted(): void {
    this.setTotalsByState();
    this.setSeriesData();
    this.initChart();
  }

  unmounted(): void {
    this.chart.destroy();
  }

  private initChart(): void {
    const el = document.getElementById("bar-chart") as HTMLElement;
    const data = this.chartData;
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
          formatter: () => ``,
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
              return w <= 768;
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
          useSeriesColor: true,
          dataLabels: {
            useSeriesColor: false,
          },
        },
      },
      usageStatistics: false,
    } as BarChartOptions;
    this.chart = new BarChart({ el, data, options });
  }

  private setTotalsByState(): void {
    if (this.states) {
      this.states.forEach((state: IState) => {
        const stateName = state.name;
        let actionByState: { [key: string]: number } = {};
        const actions = state.annualActions
          .filter((annualActions: IAnnualStateActions) =>
            annualActions ? annualActions.year === 2020 : false
          )
          .flatMap(
            (annualActions: IAnnualStateActions) => annualActions.actions
          )
          .reduce((total: number, currentAction: IAction) => {
            if (
              currentAction &&
              currentAction.amount &&
              currentAction.amount > 0
            ) {
              if (currentAction.amount === 0.5) {
                return (total += 1);
              } else {
                return (total += currentAction.amount);
              }
            } else {
              return total;
            }
          }, 0);
        actionByState[`${stateName}`] = actions;
        this.totalsByState = { ...this.totalsByState, ...actionByState };
      });
    }
  }

  /**
   * Creates an Array containing an object per State
   * which has the state's name and the total amount of that states expropriations
   * assigned to every party's index according to the `this.parties` list
   */
  private setSeriesData(): void {
    this.states.forEach((state: IState) => {
      const dataArray = [] as number[];
      const stateObj = { name: state.name, data: dataArray };
      state.annualActions
        .filter((actions: IAnnualStateActions) => actions.year === 2020)
        .forEach((actions: IAnnualStateActions) => {
          if (actions && actions.parties) {
            for (let i = 0; i < this.parties.length; i++) {
              let total = 0;
              if (this.totalsByState[state.name] < 0) {
                total = 0;
              } else if (this.totalsByState[state.name] === 0.5) {
                total = 1;
              } else {
                total = this.totalsByState[state.name];
              }

              if (actions.parties.includes(this.parties[i])) {
                stateObj.data[i] = total;
              } else {
                stateObj.data[i] = 0;
              }
            }
          }
        });
      this.chartData.series = [...this.chartData.series, stateObj];
    });
  }
}
</script>

<style scoped>
#bar-chart {
  @apply container;
  @apply mx-auto;
}
@media screen and (orientation: landscape) and (max-height: 440px) {
  #bar-chart {
    height: 100vh !important;
  }
}
@media screen and (min-width: 390px) {
  #bar-chart {
    width: calc(100vw - 4rem) !important;
  }
}
@screen sm {
  #bar-chart {
    height: 70vh !important;
  }
}
@screen md {
  #bar-chart {
    width: 65vw !important;
  }
}
@screen lg {
  #bar-chart {
    width: 60vw !important;
  }
}
@media screen and (min-width: 1749px) {
  #bar-chart {
    width: 55vw !important;
  }
}
</style>
