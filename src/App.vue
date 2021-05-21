<template>
  <Header />
  <main>
    <Hero />
    <Expropriation :states="states" :annualTotals="annualTotals" />
    <Analysis />
    <Demands />
  </main>
  <Footer />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

import Analysis from "./components/Analysis.vue";
import Demands from "./components/Demands.vue";
import Expropriation from "./components/Expropriation.vue";
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
import Hero from "./components/Hero.vue";

import * as data from "./assets/data/data.json";
import { IDb } from "./interfaces/db.interface";
import { IState } from "./interfaces/state.interface";
import { IAnnualTotalActions } from "./interfaces/annual-total-actions.interface";

@Options({
  components: {
    Header,
    Hero,
    Expropriation,
    Analysis,
    Demands,
    Footer,
  },
})
export default class App extends Vue {
  states!: IState[];
  annualTotals!: IAnnualTotalActions[];

  created(): void {
    const { states, annualTotals } = data as IDb;
    this.states = states ?? [];
    this.annualTotals = annualTotals ?? [];
  }
}
</script>

<style></style>
