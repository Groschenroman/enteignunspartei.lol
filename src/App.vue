<template>
  <Header />
  <main>
    <Hero />
    <Expropriation :statistics="statistics" />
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
import { IState } from "./interfaces/state.interface";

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
  statistics!: IState[];

  created(): void {
    this.statistics = data.stats as IState[];
  }
}
</script>

<style></style>
