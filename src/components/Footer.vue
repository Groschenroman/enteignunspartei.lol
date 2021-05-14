<template>
  <footer class="relative bottom-0 bg-primary text-white">
    <section class="bg-secondary py-50">
      <h3
        class="
          max-w-max
          xl:max-w-xl
          mx-auto
          px-5
          font-black
          text-3xl text-center
          leading-9
          tracking-wide
          uppercase
        "
      >
        Du willst mitreden? Mitmachen?
      </h3>
      <h3
        class="
          max-w-max
          xl:max-w-xl
          mx-auto
          px-5
          font-light
          text-3xl text-center
          leading-9
          tracking-wide
          uppercase
          mb-8
        "
      >
        Super! Misch Dich ein!
      </h3>
      <p class="max-w-max xl:max-w-xl mx-auto text-center px-5">
        <a href="https://www.city-cdu.de/" class="underline hover:no-underline"
          >Hier</a
        >
        geht's zur Homepage des Kreisverbands CDU Charlottenburg-Wilmdersdorf
      </p>
    </section>
    <section class="max-w-xl mx-auto px-5 py-50">
      <a
        href="/"
        title="CDU Charlottenburg-Wilmersdorf | Union für Eigentum"
        class="relative block p-5 bg-black bottomlogo"
      >
        <img
          alt="CDU Charlottenburg-Wilmersdorf | Union für Eigentum"
          title="CDU Charlottenburg-Wilmersdorf | Union für Eigentum"
          src="../assets/img/logo.svg"
        />
      </a>
      <p class="mt-8 text-sm font-light">
        Homepage des Arbeitskreises<br />
        Union für Eigentum<br />
        im CDU Kreisverband Charlottenburg-Wilmersdorf
      </p>
      <a
        href="https://www.facebook.com/citycdu/"
        target="_blank"
        title="CDU Charlottenburg-Wilmersdorf auf Facebook"
        ><i class="icon-facebook block my-6"></i
      ></a>
      <ul class="flex mt-6 text-base leading-6 uppercase">
        <li><a href="/impressum" title="Impressum">Impressum</a></li>
        <li>
          <a href="/datenschutz" title="Datenschutz" class="ml-7"
            >Datenschutz</a
          >
        </li>
      </ul>
    </section>
    <section class="bg-black flex justify-between items-center meta">
      <div
        class="
          bg-secondary
          h-full
          w-1/4
          py-5
          text-sm
          font-light
          text-right
          copyright
        "
      >
        <p>
          @{{ year }} Union für Eigentum<br />
          Alle Rechte vorbehalten.
        </p>
      </div>
      <div class="uppercase font-light tracking-wide px-5 subtle">
        Realisation Sharkbizz Media Gmbh &amp; Co.
      </div>
    </section>
  </footer>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class Footer extends Vue {
  get year(): number {
    const d = new Date();
    const y = d.getFullYear();
    return y;
  }
}
</script>

<style scoped>
.bottomlogo {
  width: 140px;
}
.icon-facebook::before {
  content: "";
  background-image: url("../assets/img/icon-facebook.svg");
  width: 18px;
  height: 18px;
  @apply inline-block;
  @apply bg-no-repeat;
  @apply bg-contain;
  @apply bg-center;
}
.py-50 {
  padding-top: 50px;
  padding-bottom: 50px;
}
.meta {
  height: 84px;
}
.copyright {
  @apply relative;
  line-height: 22px;
  padding-left: 30px;
  padding-right: 30px;
}
.copyright::after {
  background: url("../assets/img/bevel-turquoise-r.svg") no-repeat;
  content: "";
  @apply absolute;
  @apply bg-contain;
  @apply block;
  @apply h-full;
  @apply left-full;
  @apply right-0;
  @apply top-0;
  @apply w-8;
}
.subtle {
  color: #444;
  font-size: 11px;
  line-height: 22px;
}
</style>
