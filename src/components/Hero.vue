<template>
  <section
    class="
      w-screen
      bg-bottom bg-cover
      md:bg-fixed
      bg-no-repeat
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
      <div class="max-w-max lg:w-4/5 2xl:w-3/5">
        <h1
          :class="{ animate: isMounted }"
          class="
            inline
            text-2xl
            lg:text-5xl
            xl:text-6xl
            leading-normal
            lg:leading-normal
            xl:leading-snug
            font-semibold
            bg-gray-light
            p-2
            md:px-3
            lg:px-4
            title
          "
        >
          Egal, was wir euch erzählen: wir #enteignen.
        </h1>
      </div>
    </div>
    <div class="container mx-auto text-center px-4">
      <h2
        :class="{ animate: isMounted }"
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
          sub-title
        "
      >
        Seit Jahren.
      </h2>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class Hero extends Vue {
  public isMounted = false;

  mounted(): void {
    this.$nextTick(() => {
      setTimeout(() => {
        this.isMounted = true;
      }, 1000);
    });
  }
}
</script>

<style scoped>
/* animations */
@keyframes fadeInDown {
  0% {
    transform: translateY(-50%);
    @apply opacity-0;
  }
  100% {
    transform: translateY(0%);
    @apply opacity-100;
  }
}
.title,
.sub-title {
  transform: translateY(-50%);
  @apply opacity-0;
}
.title.animate,
.sub-title.animate {
  animation: fadeInDown 800ms ease-in-out forwards;
}
.sub-title.animate {
  animation-delay: 1s;
}

.hero {
  background-image: url("../assets/img/CDU_Bundesgeschaeftsstelle_Berlin-by-Thomas_Rhiele-CC-BY-SA-2.0-DE-Wikimedia.jpg");
  height: 85vh;
}
h1,
h2 {
  @apply break-words;
  @apply whitespace-normal;
  box-decoration-break: clone;
  hyphens: none;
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
