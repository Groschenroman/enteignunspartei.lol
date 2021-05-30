/* eslint-disable prettier/prettier */
<template>
  <section id="enteignungen" class="w-screen bg-white py-16">
    <div class="container mx-auto px-5">
      <h3
        class="
          max-w-max
          xl:max-w-xl
          font-black
          text-3xl
          leading-9
          tracking-wide
          uppercase
        "
      >
        CDU – Die Enteignungspartei
      </h3>
      <p class="mt-12">
        <a
          href="https://cdu-fraktion.berlin.de/index.php?ka=8&ska=47&idn=437"
          target="_blank"
          title="Webseite zum Beschluss der CDU-Fraktion Berlin vom 24.02.2021"
          class="text-red underline hover:no-underline"
          >„Auf Enteignung kann Berlin nicht bauen“</a
        >, sagt die Berliner CDU und argumentiert mit dem
        „verfassungsrechtlichen Schutz des Eigentums“ sowie dem „Prinzip der
        sozialen Marktwirtschaft“. Diese Argumentation fällt der Partei
        ausgerechnet in dem Moment ein, wo von einer Enteignung privater
        Immobilienkonzerne endlich einmal eine ganze Stadtgesellschaft
        profitieren könnte. Wenn es aber gerade mal nicht um Mieter*innen geht,
        dann ist die CDU bundesweit geradezu begeistert dabei vom Instrument der
        Enteignung Gebrauch zu machen.
      </p>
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
        Kenntnis. Zwei Tendenzen sind dabei jedoch besonders alarmierend: Nicht
        nur werden immer weniger Enteignungsverfahren abgeschlossen, sondern es
        werden obendrein sogar immer mehr solcher Verfahren eröffnet.
      </p>
      <ExpropriationChart v-if="annualTotals" :annualTotals="annualTotals" />
      <p class="mt-12">
        <strong>Aber damit nicht genug.</strong> Die Zahl für das vergangene
        Jahr in obigem Diagramm ist auf dem Stand von Ende Mai 2020 und daher
        noch unvollständig. Eine erneute Anfrage im Haushaltsausschuss des
        Bundestages vom Februar dieses Jahres bietet eine genauere
        Aufschlüsselung der Enteignungsverfahren nach Bundesländern. Demnach
        gehören mit Sachsen-Anhalt ({{ totalsByState?.ST }}), Baden-Württemberg
        ({{ totalsByState?.BW }}), Brandenburg ({{ totalsByState?.BB }}),
        Sachsen ({{ totalsByState?.SN }}), Nordrhein-Westfalen ({{
          totalsByState?.NW
        }}), Bayern ({{ totalsByState?.BY }}) und Schleswig-Holstein ({{
          totalsByState?.SH
        }})
        <strong
          >ausgerechnet <em>unionsgeführte</em> Länder zu den Spitzenreitern
          beim Enteignen von Privateigentum.</strong
        >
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
        >
        <a
          href="https://www.rnd.de/politik/so-viele-enteignungen-gibt-es-in-deutschland-fur-den-strassenbau-WEIFUKTDVFF77JMAENZ3JB6FA4.html"
          target="_blank"
          title="So viele Enteignungen gibt es in Deutschland für den Straßenbau | Redaktionsnetzwerk Deutschland"
          class="text-secondary underline hover:no-underline ml-1"
          >Presseberichten</a
        >
        entnehmen lässt, ist die Zahl an Verfahren in Sachsen, einem Bundesland,
        das von unserer Partei seit der Wende mit Sachverstand und
        Wirtschaftskompetenz geführt wird, konstant hoch. Wir sind erschüttert
        darüber, dass die Union gerade in Bezug auf die Bedeutung des Schutzes
        und der Garantie von Privateigentum seit Jahrzehnten keine konsequente
        Haltung zeigt. Enteignungen von Seiten der Union schaden dem Ansehen
        unserer Partei.
      </p>
      <ExpropriationParties v-if="states" :states="states" />
    </div>
  </section>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { defineAsyncComponent } from "vue";
// Custom stuff
import { IState } from "src/interfaces/state.interface";
import { IAnnualTotalActions } from "src/interfaces/annual-total-actions.interface";
import { IAnnualStateActions } from "src/interfaces/annual-state-actions.interface";
import { IAction } from "src/interfaces/action.interface";

const ExpropriationChart = defineAsyncComponent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => import("./Expropriation-Chart.vue") as any
);
const ExpropriationMap = defineAsyncComponent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => import("./Expropriation-Map.vue") as any
);
const ExpropriationParties = defineAsyncComponent(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => import("./Expropriation-Parties.vue") as any
);

@Options({
  props: {
    states: Array,
    annualTotals: Array,
  },
  components: {
    ExpropriationChart,
    ExpropriationMap,
    ExpropriationParties,
  },
})
export default class Expropriation extends Vue {
  // Statistical data
  states!: IState[];
  annualTotals!: IAnnualTotalActions[];
  totalsByState: { [key: string]: number } = {};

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

  mounted(): void {
    if (this.states) {
      this.states.forEach((state: IState) => {
        const stateCode = state.code;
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
        actionByState[`${stateCode}`] = actions;
        this.totalsByState = { ...this.totalsByState, ...actionByState };
      });
    }
  }
}
</script>

<style scoped></style>
