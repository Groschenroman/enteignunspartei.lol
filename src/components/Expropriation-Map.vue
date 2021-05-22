<template>
  <h3 class="max-w-6xl mx-auto font-semibold text-xl mt-12 px-5">
    Enteignungen im Jahr 2020
  </h3>
  <div id="map" class="mt-11"></div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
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
import { IState } from "src/interfaces/state.interface";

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
    this.initMap();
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
#map {
  @apply max-w-6xl;
  @apply mx-auto;
  width: 75vw;
  height: 80vh;
  min-height: 400px;
}
</style>
