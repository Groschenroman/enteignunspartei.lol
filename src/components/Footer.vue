<template>
  <footer class="relative bottom-0 bg-primary text-white">
    <section class="bg-gray-dark py-20">
      <div class="container mx-auto px-5">
        <div class="max-w-max">
          <h3
            class="
              bg-white
              text-black
              py-1
              px-3
              font-semibold
              text-2xl
              tracking-wide
              inline
              title
            "
          >
            Weiterführende Links
          </h3>
        </div>

        <p class="mt-12 text-base flex flex-col">
          <a
            href="https://www.dwenteignen.de/"
            title="Berliner Volksbegehren »Deutsche Wohnen &amp; Co. enteignen«"
            class="no-underline hover:underline"
            >Berliner Volksbegehren »Deutsche Wohnen &amp; Co. enteignen«</a
          >
          <a
            href="https://www.mietenwahnsinn.info/"
            title="Berliner Bündnis gegen #Mietenwahnsinn"
            class="mt-8 no-underline hover:underline"
            >Berliner Bündnis gegen #Mietenwahnsinn</a
          >
        </p>
      </div>
    </section>
    <section class="bg-secondary py-20">
      <div class="container mx-auto px-5">
        <div class="max-w-max">
          <h3
            class="
              bg-white
              text-black
              py-1
              px-3
              font-semibold
              text-2xl
              tracking-wide
              inline
              title
            "
          >
            Bleiben Sie informiert.<br />Jetzt aktiv werden und für eine
            gerechtere Gesellschaft kämpfen:
          </h3>
        </div>
        <p class="mt-12">
          <a
            href="https://www.werhatdergibt.org/"
            title="Bündnis für Umverteilung »Wer hat, der gibt«"
            class="
              block
              text-center
              w-full
              md:w-4/5
              lg:w-2/5
              bg-primary
              px-5
              py-2
              text-lg
              rounded-sm
              btn
            "
            >Wer hat, der gibt</a
          >
        </p>
      </div>
    </section>
    <section
      class="bg-gray-dark flex justify-between items-center meta"
    ></section>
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
.title {
  @apply whitespace-normal;
  box-decoration-break: clone;
  hyphens: none;
}
.btn {
  transform: scale(1);
  transition: transform 0.2s ease-out;
  will-change: transform;
}
.btn:hover {
  transform: scale(0.95);
}
</style>
