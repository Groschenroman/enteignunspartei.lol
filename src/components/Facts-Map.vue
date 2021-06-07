<template>
  <h4 class="font-semibold text-2xl mt-12">
    Enteignungsverfahren im Jahr 2020 nach Bundesländern
  </h4>
  <p class="text-gray-500">Diagramme anklicken für konkrete Zahlen</p>
  <div id="map" class="mt-11"></div>
  <dl
    class="
      max-w-max
      sm:max-w-6xl
      mx-auto
      mt-8
      text-sm
      leading-tight
      flex flex-col
      lg:flex-row
      lg:justify-center
      items-center
    "
  >
    <div
      class="
        w-full
        sm:w-auto
        flex flex-col
        sm:flex-row
        items-center
        justify-start
        lg:mr-2
      "
    >
      <div class="flex justify-start items-center w-full">
        <dt
          class="
            relative
            text-transparent
            select-none
            w-4
            h-4
            mr-2
            flex
            items-center
            text-xs
            color
            yellow
          "
        >
          Gelb
        </dt>
        <dd class="sm:mr-4 xl:mr-0 xl:whitespace-nowrap">Laufende Verfahren</dd>
      </div>
      <div
        class="
          flex
          justify-start
          items-center
          mt-5
          sm:mt-0
          w-full
          xl:ml-4
          xl:mr-2
        "
      >
        <dt
          class="
            relative
            text-transparent
            select-none
            w-4
            h-4
            mr-2
            flex
            items-center
            text-xs
            color
            blue
          "
        >
          Blau
        </dt>
        <dd class="whitespace-nowrap">Abgeschlossene Verfahren</dd>
      </div>
    </div>
    <div
      class="
        w-full
        sm:w-auto
        flex flex-col
        sm:flex-row
        items-center
        justify-start
        lg:ml-2
      "
    >
      <div
        class="
          flex
          justify-start
          items-center
          mt-5
          lg:mt-0
          w-full
          sm:mr-2
          xl:ml-2
          xl:mr-4
        "
      >
        <dt
          class="
            relative
            text-transparent
            select-none
            w-4
            h-4
            mr-2
            flex
            items-center
            text-xs
            color
            red
          "
        >
          Rot
        </dt>
        <dd class="whitespace-nowrap">Neu begonnene Verfahren</dd>
      </div>
      <div class="flex justify-start items-center mt-5 lg:mt-0 sm:ml-2 w-full">
        <dt
          class="
            relative
            text-transparent
            select-none
            w-4
            h-4
            mr-2
            flex
            items-center
            text-xs
            color
            green
          "
        >
          Grün
        </dt>
        <dd class="whitespace-nowrap">Geplante Verfahren</dd>
      </div>
    </div>
  </dl>
  <div class="text-center text-base text-gray-500 mt-10">
    <div class="text-gray-700 mb-2">
      <i class="fa fa-exclamation-circle text-gray-700 mr-2"></i><b>Bremen: </b>
      <a
        href="/Antwort-BMVI-Enteignungen-2020.pdf"
        target="_blank"
        title="Auflistung des BMVI über Enteignungsverfahren in Deutschland 2020 nach Bundesländern"
        class="text-primary underline hover:no-underline"
        download
        >Laut BMVI</a
      >
      wurde "ggfs. eine geplant", was hier als
      <code>0</code> Enteignungen gewertet wird.
      <br />
      <i class="fa fa-exclamation-circle text-gray-700 mr-2"></i
      ><b>Hamburg:</b> Keine Enteignungsverfahren im betreffenden Zeitraum.
    </div>
    Quelle: Bundesministerium für Verkehr und digitale Infrastruktur
    <span class="whitespace-nowrap"
      >(<a
        href="/Antwort-BMVI-Enteignungen-2020.pdf"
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
import { IStateExpropriationsByYear } from "src/interfaces/state-expropriations-by-year.interface";
import { IExpropriation } from "src/interfaces/expropriation.interface";

@Options({
  props: {
    states: Array,
  },
})
export default class FactsMap extends Vue {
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

  protected getFeatureStyle(feature: FeatureLike, selected?: boolean): Style[] {
    // Local style storage
    const k =
      Math.random() +
      "-" +
      Math.random() +
      "-" +
      (selected ? "1-" : "") +
      feature.get("data");

    let style = this.styleCache[k];
    if (!style) {
      let radius = 15;
      // area proportional to data size: s=PI*r^2
      radius = 10 * Math.sqrt(feature.get("sum") / Math.PI);
      // data has to be an array of numbers (prerequisite of the map chart library)
      const data = feature
        .get("data")
        .flatMap((expropriation: IExpropriation) => {
          const { amount } = expropriation;
          if (amount && amount > 0) {
            return amount;
          }
          return 0;
        });
      // Slightly increase radius on click
      radius *= selected ? 1.2 : 1;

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

      // Show values on click
      if (selected) {
        const sum = feature.get("sum");

        let s = 0;
        // `data` is an array with all expropriation amounts (incl. `-1` and `0`)
        for (let i = 0; i < data.length; i++) {
          const amount = data[i] > -1 ? data[i] : 0;
          const a = ((2 * s + Math.ceil(amount)) / sum) * Math.PI - Math.PI / 2;

          if (amount > 0) {
            // Find the matching expropriation object by the array containing only the `amount` values
            let qualifier = "";
            switch (i) {
              case 0:
                qualifier = "laufend";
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
            // Label text per pie part
            const text =
              amount === 0.5 ? `1 geplant` : `${amount} ${qualifier}`;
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
    const SeaMapLayer = new TileLayer({
      source: new OSM({
        opaque: false,
        url: "https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png",
      }),
    });

    this.map = new Map({
      target: "map",
      layers: [BaseOSMLayer, SeaMapLayer],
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
        let data: IExpropriation[] = [];
        let sum = 0;
        state.expropriationsByYear.forEach(
          (stateExpropriations: IStateExpropriationsByYear) => {
            if (stateExpropriations.year === 2020) {
              stateExpropriations.expropriations.forEach(
                (expropriation: IExpropriation) => {
                  if (expropriation) {
                    data.push(expropriation);
                    const { amount } = expropriation;
                    if (amount && amount > -1) {
                      sum += amount;
                    }
                  }
                }
              );
            }
          }
        );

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
  width: calc(100vw - 40px);
  height: 80vh;
  min-height: 400px;
}
@screen sm {
  #map {
    width: 75vw;
  }
}
@media screen and (min-width: 992px) {
  #map {
    width: 52.5vw;
  }
}
.color::before {
  content: "";
  @apply absolute;
  @apply z-10;
  @apply w-4;
  @apply h-4;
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
