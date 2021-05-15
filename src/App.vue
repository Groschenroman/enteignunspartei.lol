<template>
  <Header />
  <main>
    <Hero />
    <Expropriation :stats="stats" />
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
import { IStats } from "./interfaces/stats.interface";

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
  stats!: IStats[];

  created(): void {
    this.stats = data.stats as IStats[];
  }
}
</script>

<style></style>
