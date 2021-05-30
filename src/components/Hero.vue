<template>
  <section
    class="
      w-screen
      bg-bottom bg-cover bg-fixed bg-no-repeat
      flex flex-col
      justify-between
      pt-32
      pb-7
      lg:pt-48
      lg:pb-10
      hero
    "
  >
    <div class="container mx-auto px-4">
      <div class="max-w-max lg:w-4/5">
        <h1
          class="
            inline
            text-2xl
            lg:text-5xl
            xl:text-6xl
            leading-normal
            lg:leading-normal
            xl:leading-normal
            font-semibold
            bg-gray-light
            p-2
            md:px-3
            lg:px-4
          "
        >
          Egal, was wir euch erzählen: wir #enteignen.
        </h1>
      </div>
    </div>
    <div class="container mx-auto text-center px-4">
      <h2
        class="
          inline-block
          mx-auto
          md:text-6xl
          xl:text-7xl
          leading-normal
          md:leading-normal
          xl:leading-normal
          font-medium
          bg-gray-light
          px-3
          md:py-1
          md:px-4
          lg:px-5
        "
      >
        Seit Jahren.
      </h2>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  name: "Hero",
  data() {
    return {
      isMounted: false,
    };
  },
  mounted(): void {
    this.$nextTick(() => {
      setTimeout(() => {
        console.log("is mounted: ", this.isMounted);
      }, 800);
    });
  },
});
</script>

<style scoped>
.hero {
  background-image: url("../assets/img/CDU_Bundesgeschaeftsstelle_Berlin-by-Thomas_Rhiele-CC-BY-SA-2.0-DE-Wikimedia.jpg");
  height: 85vh;
}
h1,
h2 {
  box-decoration-break: clone;
}
@media screen and (max-width: 640px) and (orientation: landscape) {
  .hero {
    @apply h-screen;
  }
}
@media screen and (max-width: 767px) {
  h2 {
    font-size: 9vw;
  }
}
@screen md {
  .hero {
    background-image: url("../assets/img/Konrad-Adenauer-Haus_(Berlin)-by-Ansgar_Koreng-CC-BY-SA-3.0_(DE).jpg");
    height: 60vh;
  }
}
@screen lg {
  .hero {
    background-image: url("../assets/img/Konrad-Adenauer-Haus_(Berlin)-by-Ansgar_Koreng-CC-BY-SA-3.0_(DE).jpg");
    height: 80vh;
  }
}
</style>
