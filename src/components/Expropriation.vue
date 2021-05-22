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
        Allein in den letzten 11 Jahren fanden bundesweit im Schnitt
        {{ annualTotalsAverage }}
        Enteignungsverfahren statt, wie sich den Angaben des
        Bundesverkehrsministeriums vom August letzten Jahres entnehmen lässt.
        Zwei Tendenzen sind dabei besonders alarmierend: Nicht nur werden immer
        weniger Enteignungsverfahren abgeschlossen, sondern es werden obendrein
        sogar immer mehr solcher Verfahren eröffnet.
      </p>
      <ExpropriationChart v-if="annualTotals" :annualTotals="annualTotals" />
      <p class="mt-12">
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
      <ExpropriationMap v-if="states" :states="states" />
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

  // public get actionsTotal(): number {
  //   const actionsLastYear = this.states
  //     .map((state: IState) => {
  //       return state.annualActions.filter(
  //         (annualAction: IAnnualStateActions) => {
  //           return annualAction.year === 2020;
  //         }
  //       );
  //     })
  //     .flat(2)
  //     .flatMap((stateActions: IAnnualStateActions) =>
  //       stateActions.actions.filter(
  //         (action: IAction) => action.status !== "planned"
  //       )
  //     )
  //     .reduce((accumulator: number, currentValue: IAction): number => {
  //       if (currentValue && currentValue?.amount > 0) {
  //         accumulator += currentValue?.amount;
  //       }
  //       return accumulator || 0;
  //     }, 0);
  //   return actionsLastYear;
  // }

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
