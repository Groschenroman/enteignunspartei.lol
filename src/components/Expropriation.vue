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
    <div class="max-w-max xl:max-w-xl mx-auto px-5 grid grid-cols-2 gap-4">
      <p>
        Laut Angaben des Bundesverkehrsministeriums fanden allein im vergangenen
        Jahr insgesamt 200 Enteignungsverfahren im Zusammenhang mit dem Bau von
        Autobahnen und Bundesstraßen statt. Mit 61 Enteignungen war Sachsen
        dabei Spitzenreiter. Und damit ausgerechnet ein Bundesland, dass seit
        1990 von unserer Partei mit Wirtschaftskompetenz und Sachverstand
        geführt wird.
        <br />
      </p>
      <div></div>
      <ul v-if="stats">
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
      </ul>
      <div id="map" class="h-full"></div>
    </div>
  </section>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

import Map from "ol/Map";
import View from "ol/View";
import { defaults as defaultControls, ScaleLine } from "ol/control";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import { OSM, Vector as VectorSource } from "ol/source";
import XYZSource from "ol/source/XYZ";
import { fromLonLat } from "ol/proj";
import "ol/ol.css";

import { IStats } from "src/interfaces/stats.interface";
import { IStatsItem } from "src/interfaces/stats-item.interface";
import { IAction } from "src/interfaces/action.interface";

@Options({
  props: {
    stats: Array,
  },
})
export default class Expropriation extends Vue {
  stats!: IStats[];
  map = new Map({});

  mounted(): void {
    this.initMap();
  }

  initMap(): void {
    const mapCenter = [10, 51]; // Germany
    // create vector layer
    const source = new VectorSource();
    const vector = new VectorLayer({
      source,
    });
    // create title layer
    const raster = new TileLayer({
      // source: new OSM(),
      source: new XYZSource({
        url: "https://stamen-tiles.a.ssl.fastly.net/toner/{z}/{x}/{y}.png",
        attributions: [
          "Map tiles by <a href='http://stamen.com' class='text-blue-900 underline hover:no-underline'>Stamen Design</a>, under <a href='http://creativecommons.org/licenses/by/3.0' class='text-blue-900 underline hover:no-underline'>CC BY 3.0</a>. <br />Data by <a href='http://openstreetmap.org' class='text-blue-900 underline hover:no-underline'>OpenStreetMap</a>, under <a href='http://www.openstreetmap.org/copyright' class='text-blue-900 underline hover:no-underline'>ODbL</a>.",
        ],
      }),
    });
    // create map with 2 layer
    this.map = new Map({
      controls: defaultControls().extend([
        new ScaleLine({
          units: "degrees",
        }),
      ]),
      target: "map",
      layers: [raster, vector],
      view: new View({
        projection: "EPSG:3857",
        center: fromLonLat(mapCenter),
        zoom: 6,
      }),
    });
  }

  get actionsTotal(): number {
    return this.stats.map((stat: IStats) =>
      stat.list
        .flatMap((item: IStatsItem) => item.actions)
        .filter((action: IAction) => action.status !== "planned")
        .flatMap((action: IAction) => action.amount || 0)
        .reduce((accumulator, amount) => accumulator + amount)
    )[0];
  }
}
</script>

<style scoped>
.columns {
  columns: 2 50%;
}
</style>
