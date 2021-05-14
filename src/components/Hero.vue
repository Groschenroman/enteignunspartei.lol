<template>
  <section class="text-white w-screen h-screen bg-cover bg-fixed">
    <div class="max-w-xl h-full mx-auto px-5 flex flex-col justify-center">
      <h1
        :class="{ animate: isMounted }"
        class="
          max-w-max
          text-6xl
          leading-tight
          font-semibold
          relative
          bg-secondary
          px-3
        "
      >
        Auf Enteignung<br />
        kann Deutschland nicht bauen.
      </h1>
      <h2
        :class="{ animate: isMounted }"
        class="
          max-w-max
          text-6xl
          leading-tight
          font-semibold
          relative
          bg-primary
          px-3
          mt-3
        "
      >
        Hören wir als CDU damit auf.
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
        this.isMounted = true;
      }, 800);
    });
  },
});
</script>

<style scoped>
@keyframes fadeInUp {
  0% {
    transform: translateY(100%);
    opacity: 0;
  }
  100% {
    transform: translateY(0%);
    opacity: 1;
  }
}
section {
  background-image: url("../assets/img/prenzlauer-berg-fassaden.jpg");
}
h1 {
  transform: translateY(100%);
  opacity: 0;
}
h1.animate {
  animation: fadeInUp 800ms ease-in-out forwards;
}
h2 {
  transform: translateY(100%);
  opacity: 0;
}
h2.animate {
  animation: fadeInUp 800ms ease-in-out 0.6s forwards;
}
h1::after,
h2::after {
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
h1::after {
  background: url("../assets/img/bevel-turquoise-r.svg") no-repeat;
}
h2::after {
  background: url("../assets/img/bevel-yellow-r.svg") no-repeat;
}
</style>
