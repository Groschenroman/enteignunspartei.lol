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
      <p class="mt-12">
        <strong
          >Seit Jahren steigt die Zahl der Enteignungen in Deutschland.</strong
        >
        Laut einer Antwort, die das Bundesverkehrsministerium im August letzten
        Jahres auf eine kleine Anfrage im Haushaltsausschuss gab, ist bundesweit
        im Zeitraum von 2009 bis 2020 in insgesamt
        {{ annualTotalsNumber }} Fällen privates Eigentum von Bürgerinnen und
        Bürgern enteignet worden. Das sind im Schnitt
        {{ annualTotalsAverage }} Enteignungen pro Jahr. Als werteorientierte
        Christdemokraten nehmen wir diese Zahlen mit größter Besorgnis zur
        Kenntnis. Zwei Tendenzen müssen uns dabei jedoch besonders alarmieren:
        Nicht nur werden immer weniger Enteignungsverfahren abgeschlossen,
        sondern es werden obendrein sogar immer mehr solcher Verfahren eröffnet.
      </p>
      <ExpropriationChart v-if="annualTotals" :annualTotals="annualTotals" />
      <p class="mt-12">
        <strong>Aber damit nicht genug.</strong> Die Zahl für das vergangene
        Jahr in obigem Diagramm ist auf dem Stand von Ende Mai 2020 und daher
        noch unvollständig. Eine erneute Anfrage im Haushaltsausschuss des
        Bundestages vom Februar dieses Jahres bietet eine genauere
        Aufschlüsselung der Enteignungsverfahren nach Bundesländern. Demnach
        gehören mit Sachsen-Anhalt, Baden-Württemberg, Brandenburg, Sachsen,
        Nordrhein-Westfalen und Bayern ausgerechnet
        <em>unionsgeführte</em> Länder zu den Spitzenreitern beim Enteignen von
        Privateigentum.
      </p>
      <ExpropriationMap v-if="states" :states="states" />
      <p class="mt-12">
        Wie sich auch
        <a
          href="https://www.tagesspiegel.de/politik/verkehrsministerium-200-enteignungen-fuer-den-strassenbau/24341202.html"
          target="_blank"
          title="200 Enteignungen für den Straßenbau | Tagesspiegel"
          class="text-secondary underline hover:no-underline"
          >wiederkehrenden</a
        >&nbsp;
        <a
          href="https://www.rnd.de/politik/so-viele-enteignungen-gibt-es-in-deutschland-fur-den-strassenbau-WEIFUKTDVFF77JMAENZ3JB6FA4.html"
          target="_blank"
          title="So viele Enteignungen gibt es in Deutschland für den Straßenbau | Redaktionsnetzwerk Deutschland"
          class="text-secondary underline hover:no-underline"
          >Presseberichten</a
        >
        entnehmen lässt, ist die Anzahl an Verfahren in Sachsen, einem
        Bundesland, das von unserer Partei seit der Wende mit Sachverstand und
        Wirtschaftskompetenz geführt wird, konstant hoch. Als teils langjährige
        Christdemokraten sind wir erschüttert darüber, dass die Union in der
        Frage des Eigentumsschutzes im gesamten Bundesgebiet eine so unrühmliche
        Rolle spielt.
      </p>
    </div>
  </section>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { defineAsyncComponent } from "vue";
// Custom stuff
import { IState } from "src/interfaces/state.interface";
import { IAnnualTotalActions } from "src/interfaces/annual-total-actions.interface";

const ExpropriationChart = defineAsyncComponent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => import("./Expropriation-Chart.vue") as any
);
const ExpropriationMap = defineAsyncComponent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => import("./Expropriation-Map.vue") as any
);

@Options({
  props: {
    states: Array,
    annualTotals: Array,
  },
  components: {
    ExpropriationChart,
    ExpropriationMap,
  },
})
export default class Expropriation extends Vue {
  // Statistical data
  states!: IState[];
  annualTotals!: IAnnualTotalActions[];
  showChart = false;

  public get annualTotalsNumber(): number {
    return this.annualTotals
      ?.map((annualTotal: IAnnualTotalActions) => annualTotal.total)
      .reduce((totalsSum: number, currentTotal) => {
        return (totalsSum += currentTotal);
      }, 0);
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
}
</script>

<style scoped></style>
