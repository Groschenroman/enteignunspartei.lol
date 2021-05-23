<template>
  <h3 class="max-w-6xl mx-auto font-semibold text-xl mt-10 px-5">
    Enteignungsverfahren im Jahr 2020 nach Ländern
  </h3>
  <div id="map" class="mt-11"></div>
  <dl
    class="
      max-w-6xl
      mx-auto
      mt-8
      px-5
      leading-tight
      flex flex-col
      xl:flex-row
      items-center
    "
  >
    <div
      class="
        flex flex-col
        md:flex-row
        items-center
        justify-start
        w-full
        xl:w-1/2
      "
    >
      <div class="flex justify-start items-center w-full md:w-1/2 xl:w-auto">
        <dt
          class="
            relative
            text-white
            select-none
            w-8
            h-8
            mr-3
            flex
            items-center
            color
            yellow
          "
        >
          Gelb
        </dt>
        <dd class="sm:mr-4 xl:mr-0">Laufende Enteignungsverfahren</dd>
      </div>
      <div
        class="
          flex
          justify-start
          items-center
          mt-5
          md:mt-0
          w-full
          md:w-1/2
          xl:w-auto
        "
      >
        <dt
          class="
            relative
            text-white
            select-none
            w-8
            h-8
            mr-3
            flex
            items-center
            color
            blue
          "
        >
          Blau
        </dt>
        <dd>Abgeschlossene Einteignungsverfahren</dd>
      </div>
    </div>
    <div
      class="
        flex flex-col
        md:flex-row
        items-center
        justify-start
        w-full
        xl:w-1/2
      "
    >
      <div
        class="
          flex
          justify-start
          items-center
          mt-5
          xl:mt-0
          w-full
          md:w-1/2
          xl:w-auto
        "
      >
        <dt
          class="
            relative
            text-white
            select-none
            w-8
            h-8
            mr-3
            flex
            items-center
            color
            red
          "
        >
          Rot
        </dt>
        <dd class="sm:mr-5 xl:mr-0">Neu begonnene Enteignungsverfahren</dd>
      </div>
      <div
        class="
          flex
          justify-start
          items-center
          mt-5
          xl:mt-0
          w-full
          md:w-1/2
          xl:w-auto
        "
      >
        <dt
          class="
            relative
            text-white
            select-none
            w-8
            h-8
            mr-3
            flex
            items-center
            color
            green
          "
        >
          Grün
        </dt>
        <dd>Geplante Enteignungsverfahren</dd>
      </div>
    </div>
  </dl>
  <div class="max-w-6xl mx-auto text-center text-sm text-gray-500 mt-10">
    <div class="text-gray-700 mb-2">
      <i class="fa fa-exclamation-circle text-secondary mr-2"></i
      ><b>Hamburg:</b> Keine Enteignungsverfahren im betreffenden Zeitraum.
    </div>
    Quelle: Bundesministerium für Verkehr und digitale Infrastruktur
    <span class="whitespace-nowrap"
      >(<a
        href="/Antwort-BMVI-Enteignungen-2020-Bundesländer.pdf"
        target="_blank"
        title="Auflistung des BMVI über Enteignungsverfahren in Deutschland 2020 nach Bundesländern"
        class="text-secondary underline hover:no-underline"
        download
        >PDF Download</a
      >)</span
    >
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
// OpenLayers
import "ol/ol.css";
import { defaults as interactionDefaults, Select } from "ol/interaction";
import { Fill, Stroke, Style, Text } from "ol/style";
import { fromLonLat } from "ol/proj";
import { Point } from "ol/geom";
import { OSM, Vector as VectorSource } from "ol/source";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import {
  default as MapChart,
  Options as ChartOptions,
} from "ol-ext/style/Chart";
// import { Color } from "ol/color";
import Feature, { FeatureLike } from "ol/Feature";
import Map from "ol/Map";
import View from "ol/View";
import { IState } from "src/interfaces/state.interface";
import { IAnnualStateActions } from "src/interfaces/annual-state-actions.interface";
import { IAction } from "src/interfaces/action.interface";

@Options({
  props: {
    states: Array,
  },
})
export default class ExpropriationMap extends Vue {
  states!: IState[];

  // Map stuff
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styleCache = {} as { [key: string]: any };
  mapCenter = [10.451526, 51.165691]; // Germany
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
    this.initMap();
  }

  protected getFeatureStyle(feature: FeatureLike, sel?: boolean): Style[] {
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
      radius = 10 * Math.sqrt(feature.get("sum") / Math.PI);
      // data has to be an array of numbers (prerequisite of the map chart library)
      const data = feature.get("data").flatMap((action: IAction) => {
        const { amount } = action;
        if (amount && amount > -1) {
          return amount;
        }
        return 0;
      });
      radius *= sel ? 1.2 : 1;

      // Create chart style
      const chartOptions = {
        type: "pie",
        colors: "classic",
        rotation: 0,
        snapToPixel: true,
        offsetX: 0,
        offsetY: 0,
        animation: 1,
        max: 100,
        radius,
        stroke: new Stroke({
          color: "#fefefe",
          width: 1.5,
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
        const sum = feature.get("sum");

        let s = 0;
        for (let i = 0; i < data.length; i++) {
          const amount = data[i] > -1 ? data[i] : 0;
          const a = ((2 * s + Math.ceil(amount)) / sum) * Math.PI - Math.PI / 2;

          if (amount > 0) {
            // // Find the matching action object by the array containing only the `amount` values
            let text = "";
            let qualifier = "";
            switch (i) {
              case 0:
                qualifier = "laufende";
                break;
              case 1:
                qualifier = "abgeschlossen";
                break;
              case 2:
                qualifier = "neu begonnen";
                break;
              default:
                qualifier = "geplant";
                break;
            }
            // Ongoing
            if (i === 0) {
              text =
                amount === 1
                  ? `${amount} ${qualifier} Enteignung`
                  : `${amount} ${qualifier} Enteignungen`;
            } else {
              text =
                amount === 0.5
                  ? `1 Enteignung geplant`
                  : amount === 1
                  ? `${amount} Enteignung ${qualifier}`
                  : `${amount} Enteignungen ${qualifier}`;
            }
            style.push(
              new Style({
                text: new Text({
                  text,
                  offsetX: Math.cos(a) * (radius + 3),
                  offsetY: Math.sin(a) * (radius + 3),
                  textAlign: a < Math.PI / 2 ? "left" : "right",
                  textBaseline: "middle",
                  fill: new Fill({ color: "#000" }),
                  scale: 1.4,
                  stroke: new Stroke({ color: "#fefefe", width: 3 }),
                }),
              })
            );
          }
          s += amount;
        }
      }
    }
    this.styleCache[k] = style;
    return style;
  }

  private initMap(): void {
    const BaseOSMLayer = new TileLayer({
      source: new OSM(),
    });
    // const TonerLayer = new TileLayer({
    //   source: new Stamen({
    //     layer: "toner-lite",
    //   }),
    // });
    const RegularLayer = new TileLayer({
      source: new OSM({
        opaque: false,
        url: "https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png",
      }),
    });

    this.map = new Map({
      target: "map",
      layers: [BaseOSMLayer, RegularLayer],
      view: new View({
        center: fromLonLat(this.mapCenter),
        zoom: this.vw <= 768 && this.vh > this.vw ? 5.6 : 6.4,
        maxZoom: 8,
      }),
      interactions: interactionDefaults({ mouseWheelZoom: false }),
    });

    let features: Feature[] = [];
    if (this.states) {
      this.states.forEach((state: IState, i: number) => {
        let data: IAction[] = [];
        let sum = 0;
        state.annualActions.forEach((stateActions: IAnnualStateActions) => {
          if (stateActions.year === 2020) {
            stateActions.actions.forEach((action: IAction) => {
              if (action) {
                data.push(action);
                const { amount } = action;
                if (amount && amount > -1) {
                  sum += amount;
                }
              }
            });
          }
        });

        features[i] = new Feature({
          geometry: new Point(fromLonLat(state.coordinates)),
          data,
          sum,
        });
      });

      const vector = new VectorLayer({
        source: new VectorSource({ features }),
        style: (feature: FeatureLike) => this.getFeatureStyle(feature),
      });
      this.map.addLayer(vector);

      // Control Select
      var select = new Select({
        style: (feature: FeatureLike) => this.getFeatureStyle(feature, true),
      });
      this.map.addInteraction(select);
    }
  }
}
</script>

<style scoped>
#map {
  @apply max-w-6xl;
  @apply mx-auto;
  width: 75vw;
  height: 80vh;
  min-height: 400px;
}
.color::before {
  content: "";
  @apply absolute;
  @apply z-10;
  @apply w-8;
  @apply h-8;
  @apply opacity-100;
  @apply rounded-full;
}
.color.yellow::before {
  background-color: #ffa500;
}
.color.blue::before {
  background-color: #0000ff;
}
.color.red::before {
  background-color: #ff0000;
}
.color.green::before {
  background-color: #008000;
}
</style>
