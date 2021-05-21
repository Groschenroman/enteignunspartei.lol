<template>
  <section id="enteignungen" class="w-screen bg-white py-12">
    <h2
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
    </h2>
    <div class="max-w-max xl:max-w-xl min-h-screen mx-auto px-5">
      <p class="mb-10">
        <strong
          >Seit Jahren steigen die Zahlen der Enteignungen bundesweit</strong
        >. Es handelt sich dabei fast ausschließlich um Verfahren im
        Zusammenhang mit dem Bau von Autobahnen und Bundesstraßen. Die Grundlage
        dafür bilden maßgeblich zwei Gesetze.
      </p>
      <article class="flex items-stretch mb-4">
        <header>
          <div
            class="
              bg-primary
              mr-6
              bg-contain bg-no-repeat bg-right-top
              gesetze-icon
            "
          >
            <i class="fa fa-book"></i>
          </div>
        </header>
        <main class="block w-full bg-gray-200 py-6 px-8 mb-4 rounded-sm">
          <blockquote>
            <span class="block font-semibold text-2xl leading-none mb-3">
              <b>Artikel 14</b> Grundgesetz
            </span>
            <ol class="ml-4 list-decimal">
              <li>
                Das Eigentum und das Erbrecht werden gewährleistet. Inhalt und
                Schranken werden durch die Gesetze bestimmt.
              </li>
              <li>
                Eigentum verpflichtet. Sein Gebrauch soll zugleich dem Wohle der
                Allgemeinheit dienen.
              </li>
              <li>
                Eine Enteignung ist nur zum Wohle der Allgemeinheit zulässig.
                Sie darf nur durch Gesetz oder auf Grund eines Gesetzes
                erfolgen, das Art und Ausmaß der Entschädigung regelt. Die
                Entschädigung ist unter gerechter Abwägung der Interessen der
                Allgemeinheit und der Beteiligten zu bestimmen. Wegen der Höhe
                der Entschädigung steht im Streitfalle der Rechtsweg vor den
                ordentlichen Gerichten offen.
              </li>
            </ol>
            <cite class="block mt-2 cursor-pointer text-blue-800"
              ><a
                href="https://www.gesetze-im-internet.de/gg/art_14.html"
                target="_blank"
                >Gesetze im Internet | Bundesamt für Justiz</a
              ></cite
            >
          </blockquote>
        </main>
      </article>
      <article class="flex items-stretch mb-4">
        <header>
          <div
            class="
              bg-primary
              mr-6
              bg-contain bg-no-repeat bg-right-top
              gesetze-icon
            "
          >
            <i class="fa fa-book"></i>
          </div>
        </header>
        <main class="block w-full bg-gray-200 py-6 px-8 mb-4 rounded-sm">
          <blockquote>
            <span class="block font-semibold text-2xl leading-none mb-3">
              <b>§ 19 Enteignung</b> Bundesfernstraßengesetz (FStrG)
            </span>
            <ol class="ml-4 list-decimal">
              <li>
                Das Eigentum und das Erbrecht werden gewährleistet. Inhalt und
                Schranken werden durch die Gesetze bestimmt.
              </li>
              <li>
                Eigentum verpflichtet. Sein Gebrauch soll zugleich dem Wohle der
                Allgemeinheit dienen.
              </li>
              <li>
                Eine Enteignung ist nur zum Wohle der Allgemeinheit zulässig.
                Sie darf nur durch Gesetz oder auf Grund eines Gesetzes
                erfolgen, das Art und Ausmaß der Entschädigung regelt. Die
                Entschädigung ist unter gerechter Abwägung der Interessen der
                Allgemeinheit und der Beteiligten zu bestimmen. Wegen der Höhe
                der Entschädigung steht im Streitfalle der Rechtsweg vor den
                ordentlichen Gerichten offen.
              </li>
            </ol>
            <cite class="block mt-2 cursor-pointer text-blue-800"
              ><a
                href="https://www.gesetze-im-internet.de/fstrg/__19.html"
                target="_blank"
                >Gesetze im Internet | Bundesamt für Justiz</a
              ></cite
            >
          </blockquote>
        </main>
      </article>
      <p class="mb-10">
        Laut Angaben des Bundesverkehrsministeriums fanden allein im vergangenen
        Jahr insgesamt 200 Enteignungsverfahren im Zusammenhang mit dem Bau von
        Autobahnen und Bundesstraßen statt. Mit 61 Enteignungen war Sachsen
        dabei Spitzenreiter. Und damit ausgerechnet ein Bundesland, dass seit
        1990 von unserer Partei mit Wirtschaftskompetenz und Sachverstand
        geführt wird.
      </p>
      <ul v-if="states" class="grid grid-cols-4 gap-4">
        <li
          v-for="{ state, annualActions } in states"
          :key="[state, annualActions]"
        >
          <ul>
            <b>{{ state }}</b>
            <li
              v-for="{ year, actions } in annualActions"
              :key="[year, actions]"
            >
              <span v-if="year && actions">
                {{ year }}:
                <i>{{
                  actions[0].amount + (actions[1] ? actions[1].amount : 0)
                }}</i>
              </span>
              <span v-else>keine Angaben</span>
            </li>
          </ul>
        </li>
      </ul>
      <div class="bg-black text-white text-center py-2 px-5 my-4">
        insgesamt: <i>{{ actionsTotal }}</i>
      </div>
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

  // Map stuff
  mapCenter = [10.4, 51.3]; // Germany
  // => SWITCH LAT-LON VALUES TO LON-LAT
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
.gesetze-icon {
  background-image: url("../assets/img/bevel-white-l.svg");
  font-size: 40px;
  line-height: 1;
  padding: 20px 30px 20px 20px;
  width: 85px;
  height: 81px;
}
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
