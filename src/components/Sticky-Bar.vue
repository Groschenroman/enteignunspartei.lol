<template>
  <div class="relative bg-gray-200 h-20">
    <div
      class="
        absolute
        inset-y-0
        px-5
        text-gray-500 text-center
        leading-tight
        flex
        items-center
        sizing
      "
    >
      Eine Serviceseite des Umverteilungsbündnisses »Wer hat, der gibt«
    </div>
    <div class="container mx-auto px-5 flex items-center">
      <!-- Logo -->
      <a
        href="/"
        title="CDU - Die Enteignungspartei"
        class="block mr-5"
        id="whdg-logo"
      >
        <img
          src="/wer-hat-der-gibt-logo.svg"
          alt="Logo | Wer hat, der gibt"
          width="120"
          height="53"
          class="bg-white"
        />
      </a>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/no-empty-function */
import { Vue } from "vue-class-component";

export default class StickyBar extends Vue {
  public whdgLogo!: HTMLElement | null;
  public logoBoxTop!: number;

  mounted(): void {
    // Make WHDG logo sticky when overlapping CDU
    this.whdgLogo = document.getElementById("whdg-logo");
    const logoBox = this.whdgLogo
      ? this.whdgLogo.getBoundingClientRect()
      : null;
    this.logoBoxTop = logoBox ? logoBox.top : 0;

    window.addEventListener("scroll", () => {
      if (this.whdgLogo && this.logoBoxTop) {
        if (window.pageYOffset > this.logoBoxTop) {
          requestAnimationFrame(() => {
            if (this.whdgLogo) {
              this.whdgLogo.classList.add("sticks");
            }
          });
        } else {
          requestAnimationFrame(() => {
            if (this.whdgLogo) {
              this.whdgLogo.classList.remove("sticks");
            }
          });
        }
      }
    });
  }
}
</script>

<style scoped>
#whdg-logo {
  @apply block;
  @apply relative;
  @apply z-10;
  min-width: 120px;
  padding-top: 13px;
  padding-bottom: 13px;
}
#whdg-logo.sticks {
  position: fixed;
  top: 0;
}
.sizing {
  @apply right-0;
  @apply text-xs;
  @apply max-w-min;
}
@screen sm {
  .sizing {
    @apply text-sm;
    @apply max-w-max;
  }
}
@screen md {
  .sizing {
    @apply text-base;
  }
}
@screen lg {
  .sizing {
    @apply text-base;
    @apply inset-x-0;
    @apply max-w-none;
    @apply justify-center;
  }
}
</style>
