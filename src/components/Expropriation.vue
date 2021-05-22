<template>
  <section id="enteignungen" class="w-screen bg-white py-16">
    <div class="max-w-max xl:max-w-xl mx-auto px-5">
      <h2
        class="
          max-w-max
          xl:max-w-xl
          mx-auto
          font-black
          text-3xl
          leading-9
          tracking-wide
          uppercase
        "
      >
        Eigentum verpflichtet – zum Schutz desselben
      </h2>
      <p class="mt-16">
        <strong
          >Seit Jahren steigt die Zahl der Enteignungen in Deutschland.</strong
        >
        Allein in den letzten 11 Jahren fanden bundesweit im Schnitt
        {{ annualTotalsAverage }}
        Enteignungsverfahren statt, wie sich den Angaben des
        Bundesverkehrsministeriums vom August letzten Jahres entnehmen lässt.
        Zwei Tendenzen sind dabei besonders alarmierend: Nicht nur werden immer
        weniger Enteignungsverfahren abgeschlossen, sondern es werden obendrein
        sogar immer mehr solcher Verfahren eröffnet.
      </p>
      <h3 class="max-w-6xl mx-auto font-semibold text-xl mt-16 px-5">
        Enteignungen in Deutschland von 2009 bis 2020
      </h3>
      <div id="chart" style="height: 70vh; width: 90vw"></div>
      <div class="max-w-6xl mx-auto text-center text-xs text-gray-500">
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
      <p class="mt-16">
        <strong>Aber es kommt noch dicker.</strong> Die Zahl für das Jahr 2020
        im Diagramm ist auf dem Stand von Ende Mai 2020 und daher noch
        unvollständig. Eine Anfrage im Haushaltsausschuss des Bundestages
        lieferte in diesem Frühjahr einen genaueren Wert und schlüsselt die
        Enteignungsverfahren nach Bundesländern auf. Sowohl diese Daten als auch
        <a
          href="https://www.tagesspiegel.de/politik/verkehrsministerium-200-enteignungen-fuer-den-strassenbau/24341202.html"
          target="_blank"
          title="200 Enteignungen für den Straßenbau | Tagesspiegel"
          class="text-secondary underline hover:no-underline"
          >wiederkehrende</a
        >&nbsp;
        <a
          href="https://www.rnd.de/politik/so-viele-enteignungen-gibt-es-in-deutschland-fur-den-strassenbau-WEIFUKTDVFF77JMAENZ3JB6FA4.html"
          target="_blank"
          title="So viele Enteignungen gibt es in Deutschland für den Straßenbau | Redaktionsnetzwerk Deutschland"
          class="text-secondary underline hover:no-underline"
          >Presseberichte</a
        >
        zeigen, dass Sachsen im Ländervergleich immer wieder mit Abstand die
        meisten Enteignungen durchführt. Wir sind erschüttert, dass ausgerechnet
        ein Bundesland, das seit der Wende von unserer Partei mit Sachverstand
        und Wirtschaftskompetenz regiert und von den Bürgern dafür verdient
        gewürdigt wird, in Sachen Enteignung eine so unrühmliche Rolle spielt.
      </p>
      <h3 class="max-w-6xl mx-auto font-semibold text-xl mt-16 px-5">
        Enteignungen im Jahr 2020
      </h3>
      <div id="map" class="mt-11"></div>
    </div>
  </section>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
// Chart
import {
  ColumnChart,
  ColumnChartOptions,
  BoxSeriesData,
} from "@toast-ui/chart";
// OpenLayers
import "ol/ol.css";
import { defaults as interactionDefaults } from "ol/interaction";
import { Fill, Stroke, Style, Text } from "ol/style";
import { fromLonLat } from "ol/proj";
import { Point } from "ol/geom";
import { Stamen, Vector as VectorSource } from "ol/source";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import {
  default as MapChart,
  Options as ChartOptions,
} from "ol-ext/style/Chart";
import Feature, { FeatureLike } from "ol/Feature";
import Map from "ol/Map";
import View from "ol/View";
// Custom stuff
import { IState } from "src/interfaces/state.interface";
import { IAnnualStateActions } from "src/interfaces/annual-state-actions.interface";
import { IAction } from "src/interfaces/action.interface";
import { IAnnualTotalActions } from "src/interfaces/annual-total-actions.interface";

@Options({
  props: {
    states: Array,
    annualTotals: Array,
  },
})
export default class Expropriation extends Vue {
  // Statistical data
  states!: IState[];
  annualTotals!: IAnnualTotalActions[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styleCache = {} as { [key: string]: any };

  // Chart stuff
  chart!: ColumnChart;

  // Map stuff
  mapCenter = [10.4, 51.3]; // Germany
  // => TODO: SWITCH LAT-LON VALUES TO LON-LAT
  map!: Map;

  vw = Math.max(
    document.documentElement.clientWidth || 0,
    window.innerWidth || 0
  );
  vh = Math.max(
    document.documentElement.clientHeight || 0,
    window.innerHeight || 0
  );

  mounted(): void {
    this.initChart();
    this.initMap();
  }

  unmounted(): void {
    this.chart.destroy();
  }

  public get actionsTotal(): number {
    const actionsLastYear = this.states
      .map((state: IState) => {
        return state.annualActions.filter(
          (annualAction: IAnnualStateActions) => {
            return annualAction.year === 2020;
          }
        );
      })
      .flat(2)
      .flatMap((stateActions: IAnnualStateActions) =>
        stateActions.actions.filter(
          (action: IAction) => action.status !== "planned"
        )
      )
      .reduce((accumulator: number, currentValue: IAction): number => {
        if (currentValue && currentValue?.amount > 0) {
          accumulator += currentValue?.amount;
        }
        return accumulator || 0;
      }, 0);
    return actionsLastYear;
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

  protected getFeatureStyle(feature: FeatureLike, sel = null): Style[] {
    const k =
      Math.random() +
      "-" +
      Math.random() +
      "-" +
      (sel ? "1-" : "") +
      feature.get("data");
    let style = this.styleCache[k];
    if (!style) {
      let radius = 15;
      // area proportional to data size: s=PI*r^2
      radius = 8 * Math.sqrt(feature.get("sum") / Math.PI);
      const data = feature.get("data");
      radius *= sel ? 1.2 : 1;

      // Create chart style
      const chartOptions = {
        type: "pie",
        colors: "classic",
        rotation: 0,
        snapToPixel: true,
        offsetX: 5,
        offsetY: 5,
        animation: 1,
        max: 100,
        radius,
        stroke: new Stroke({
          color: "#fff",
          width: 2,
        }),
        data,
      } as ChartOptions;
      style = [
        new Style({
          image: new MapChart(chartOptions),
        }),
      ];

      // Show values on select
      if (sel) {
        console.log(sel);
        const sum = feature.get("sum");

        let s = 0;
        for (let i = 0; i < data.length; i++) {
          const d = data[i];
          const a = ((2 * s + d) / sum) * Math.PI - Math.PI / 2;
          const v = Math.round((d / sum) * 1000);
          if (v > 0) {
            style.push(
              new Style({
                text: new Text({
                  text: v / 10 + "%" /* d.toString() */,
                  offsetX: Math.cos(a) * (radius + 3),
                  offsetY: Math.sin(a) * (radius + 3),
                  textAlign: a < Math.PI / 2 ? "left" : "right",
                  textBaseline: "middle",
                  stroke: new Stroke({ color: "#fff", width: 2.5 }),
                  fill: new Fill({ color: "#333" }),
                }),
              })
            );
          }
          s += d;
        }
      }
    }
    this.styleCache[k] = style;
    return style;
  }

  private initChart(): void {
    const el = document.getElementById("chart") as HTMLElement;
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
              return w <= 640;
            },
            options: {
              series: {
                datalabels: {
                  visible: false,
                },
              },
              legend: {
                visible: false,
              },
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

  private initMap(): void {
    const layer = new TileLayer({
      source: new Stamen({
        layer: "toner",
      }),
    });

    this.map = new Map({
      target: "map",
      // layers: [raster, vector],
      layers: [layer],
      view: new View({
        center: fromLonLat(this.mapCenter),
        zoom: this.vw <= 768 && this.vh > this.vw ? 5.6 : 6.4,
        maxZoom: 7,
      }),
      interactions: interactionDefaults({ mouseWheelZoom: false }),
    });

    // 30 random features with data: array of 4 values
    const ext = this.map.getView().calculateExtent(this.map.getSize());
    const features = [];
    for (let i = 0; i < 30; ++i) {
      let n,
        nb = 0,
        data = [];
      for (let k = 0; k < 4; k++) {
        n = Math.round(8 * Math.random());
        data.push(n);
        nb += n;
      }
      features[i] = new Feature({
        geometry: new Point([
          ext[0] + (ext[2] - ext[0]) * Math.random(),
          ext[1] + (ext[3] - ext[1]) * Math.random(),
        ]),
        data,
        sum: nb,
      });
    }
    const vector = new VectorLayer({
      source: new VectorSource({ features }),
      style: (f) => {
        return this.getFeatureStyle(f);
      },
    });
    this.map.addLayer(vector);
  }
}
</script>

<style scoped>
#chart,
#map {
  @apply max-w-6xl;
  @apply mx-auto;
}
#map {
  width: 75vw;
  height: 80vh;
  min-height: 400px;
}
</style>
