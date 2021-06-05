<template>
  <Header />
  <main>
    <Hero />
    <Sticky-Bar />
    <Facts :states="states" :annualTotals="annualTotals" />
    <Samples />
    <Context />
    <Summary />
  </main>
  <Footer />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

import Context from "./components/Context.vue";
import Facts from "./components/Facts.vue";
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
import Hero from "./components/Hero.vue";
import Samples from "./components/Samples.vue";
import StickyBar from "./components/Sticky-Bar.vue";
import Summary from "./components/Summary.vue";

import * as data from "./assets/data/data.json";
import { IDb } from "./interfaces/db.interface";
import { IState } from "./interfaces/state.interface";
import { IAnnualTotalActions } from "./interfaces/annual-total-actions.interface";

@Options({
  components: {
    Context,
    Header,
    Hero,
    Facts,
    Samples,
    StickyBar,
    Summary,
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
