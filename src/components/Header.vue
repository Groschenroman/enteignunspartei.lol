<template>
  <header class="fixed top-0 left-0 w-full z-50">
    <div class="main-mobile-nav py-4 text-white">
      <div class="flex w-full px-2 items-center justify-between">
        <!-- Logo -->
        <a
          href="/"
          title="CDU - Die Enteignungspartei"
          class="block text-red logo-link"
        >
          <img
            alt="CDU - Die Enteignungspartei"
            title="CDU - Die Enteignungspartei"
            src="../assets/img/cdu-logo.svg"
            id="logo"
            height="32"
            width="108"
            class="block h-full w-full text-red"
          />
        </a>
        <!-- Menu -->
        <div class="flex" aria-label="Main Menu" :aria-expanded="showMenu">
          <button
            @click="toggleMenu()"
            class="lg:hidden lg:w-0 relative z-10 cursor-pointer menu-btn"
            :class="{ open: showMenu }"
          >
            <svg viewBox="0 0 100 100" width="50px" height="50px">
              <path
                d="M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058"
                class="line line1"
              ></path>
              <path d="M 20,50 H 80" class="line line2"></path>
              <path
                d="M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942"
                class="line line3"
              ></path>
            </svg>
          </button>
          <div
            v-if="showMenu"
            class="
              absolute
              top-0
              left-0
              h-screen
              w-screen
              flex
              justify-center
              text-center
              bg-primary
            "
          >
            <nav class="mt-24 w-3/5">
              <ul class="text-base uppercase">
                <li class="p-4 border-b-2 border-white border-opacity-50">
                  <a @click="toggleMenu()" href="#enteignungen">Enteignungen</a>
                </li>
                <li class="p-4 border-b-2 border-white border-opacity-50">
                  <a @click="toggleMenu()" href="#einschaetzungen"
                    >Einschätzungen</a
                  >
                </li>
                <li class="p-4 border-b-2 border-white border-opacity-50">
                  <a @click="toggleMenu()" href="#forderungen">Forderungen</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

// eslint-disable-next-line @typescript-eslint/no-empty-function
const window = { smoothScrollToElement: () => {} };

export default class Header extends Vue {
  public showMenu = false;

  public toggleMenu(): void {
    this.showMenu = !this.showMenu;
    window.smoothScrollToElement();
  }
}
</script>

<style scoped>
.main-mobile-nav {
  background-image: linear-gradient(
    to bottom,
    rgba(50, 48, 46, 0.8),
    rgba(50, 48, 46, 0)
  );
}
.logo-link {
  @apply h-8;
  width: 108px;
}
.menu-btn .line {
  fill: none;
  stroke: currentColor;
  stroke-width: 6;
  transition: stroke-dasharray 0.6s cubic-bezier(0.4, 0, 0.2, 1),
    stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
/* Closed */
.menu-btn .line1,
.menu-btn .line3 {
  stroke-dasharray: 60 207;
}
.menu-btn .line2 {
  stroke-dasharray: 60 60;
}
/* Open */
.menu-btn.open .line1,
.menu-btn.open .line3 {
  stroke-dasharray: 90 207;
  stroke-dashoffset: -134;
}
.menu-btn.open .line2 {
  stroke-dasharray: 1 60;
  stroke-dashoffset: -30;
}
</style>
