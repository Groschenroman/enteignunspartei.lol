<template>
  <Header />
  <main>
    <Hero />
    <Expropriation />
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
export default class App extends Vue {}
</script>

<style></style>
