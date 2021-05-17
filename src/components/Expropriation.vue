<template>
  <section id="enteignungen" class="w-screen bg-white py-12">
    <h3
      class="
        max-w-max
        xl:max-w-xl
        mx-auto
        px-5
        font-black
        text-3xl
        leading-9
        tracking-wide
        uppercase
        mb-8
      "
    >
      Eigentum verpflichtet – zum Schutz desselben
    </h3>
    <div class="max-w-max xl:max-w-xl min-h-screen mx-auto px-5">
      <p class="mb-10 columns">
        Laut Angaben des Bundesverkehrsministeriums fanden allein im vergangenen
        Jahr insgesamt 200 Enteignungsverfahren im Zusammenhang mit dem Bau von
        Autobahnen und Bundesstraßen statt. Mit 61 Enteignungen war Sachsen
        dabei Spitzenreiter. Und damit ausgerechnet ein Bundesland, dass seit
        1990 von unserer Partei mit Wirtschaftskompetenz und Sachverstand
        geführt wird.
      </p>
      <!-- <ul v-if="stats">
        <li v-for="{ year, list } in stats" :key="[year, list]">
          <ul>
            <b>{{ year }}</b>
            <li v-for="{ state, actions } in list" :key="[state, actions]">
              {{ state }}:
              <i>{{
                actions[0].amount + (actions[1] ? actions[1].amount : 0)
              }}</i>
            </li>
          </ul>
          insgesamt: <i>{{ actionsTotal }}</i>
        </li>
      </ul> -->
      <div id="map"></div>
    </div>
  </section>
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
import Chart, { Options as ChartOptions } from "ol-ext/style/Chart";
import Feature, { FeatureLike } from "ol/Feature";
import Map from "ol/Map";
import View from "ol/View";
// Custom stuff
import { IStats } from "src/interfaces/stats.interface";
import { IStatsItem } from "src/interfaces/stats-item.interface";
import { IAction } from "src/interfaces/action.interface";

@Options({
  props: {
    stats: Array,
  },
})
export default class Expropriation extends Vue {
  // Statistical data
  stats!: IStats[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styleCache = {} as { [key: string]: any };

  // Map stuff
  mapCenter = [10.4, 51.3]; // Germany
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

  initMap(): void {
    // const convertedData = this.stats.map((annualStat: IStats) => {
    //   const { year } = annualStat;
    //   if (year === "2020") {
    //     const annualList = annualStat.list.map((item: IStatsItem) => {
    //       const { state } = item;
    //       const properties = { ...item };
    //       const coordinates = [10.4, 49];
    //       const newFeature = new Feature({
    //         type: "Feature",
    //         geometry: new Point(coordinates),
    //         properties,
    //         id: state,
    //       });
    //       return newFeature;
    //     });
    //     console.log(annualList);
    //   }
    // }) as unknown;
    // this.features = convertedData as Feature<Geometry>[];
    // this.geoJsonObject = {
    //   type: "FeatureCollection",
    //   features: this.features,
    // };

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

  public get actionsTotal(): number {
    return this.stats.map((stat: IStats) =>
      stat.list
        .flatMap((item: IStatsItem) => item.actions)
        .filter((action: IAction) => action.status !== "planned")
        .flatMap((action: IAction) => action.amount || 0)
        .reduce((accumulator, amount) => accumulator + amount)
    )[0];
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
          image: new Chart(chartOptions),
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
}
</script>

<style scoped>
#map {
  height: 80vh;
  min-height: 400px;
}
@screen md {
  .columns {
    columns: auto 2;
    hyphens: auto;
  }
}
</style>
