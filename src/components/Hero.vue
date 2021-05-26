<template>
  <section class="text-white w-screen h-screen bg-cover bg-fixed">
    <h1 class="h-full mx-auto px-5 flex flex-col justify-center headlines">
      <span
        :class="{ animate: isMounted }"
        class="
          block
          max-w-max
          text-4xl
          md:text-6xl
          leading-tight
          font-semibold
          relative
          bg-secondary
          -ml-5
          mr-4
          md:mx-0
          px-3
          py-2
          title
        "
      >
        Auf Enteignung<br />
        kann Deutschland nicht bauen.
      </span>
      <span
        :class="{ animate: isMounted }"
        class="
          block
          max-w-max
          text-4xl
          md:text-6xl
          leading-tight
          font-semibold
          relative
          bg-primary
          -ml-5
          mr-4
          md:mx-0
          px-3
          py-2
          mt-3
          sub-title
        "
      >
        Hören wir als CDU damit auf.
      </span>
    </h1>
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
    @apply opacity-0;
  }
  100% {
    transform: translateY(0%);
    @apply opacity-100;
  }
}
section {
  @apply bg-bottom;
  background-image: url("../assets/img/hero.jpg");
}
@media screen and (orientation: portrait) and (max-width: 768px) {
  section {
    background-image: url("../assets/img/hero-portrait.jpg");
  }
}
.headlines {
  max-width: 80vw;
}
@screen 2lg {
  .headlines {
    @apply max-w-xl;
  }
}
.title,
.sub-title {
  transform: translateY(100%);
  @apply opacity-0;
}
.title.animate,
.sub-title.animate {
  animation: fadeInUp 800ms ease-in-out forwards;
}
.sub-title.animate {
  animation-delay: 0.6s;
}
.title::after,
.sub-title::after {
  content: "";
  @apply absolute;
  @apply bg-contain;
  @apply block;
  @apply h-full;
  @apply left-full;
  @apply right-0;
  @apply top-0;
  @apply w-12;
  @apply -z-10;
}
.title::after {
  background: url("../assets/img/bevel-turquoise-r.svg") no-repeat;
}
.sub-title::after {
  background: url("../assets/img/bevel-yellow-r.svg") no-repeat;
}
</style>
