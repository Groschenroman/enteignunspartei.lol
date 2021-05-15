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
      </p>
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
    </div>
  </section>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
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
