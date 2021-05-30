<template>
  <header class="fixed top-0 left-0 w-full z-50">
    <div class="main-mobile-nav py-4 text-white">
      <div class="container flex w-full px-2 items-center justify-between">
        <!-- Logo -->
        <a href="/" title="CDU - Die Enteignungspartei" class="text-red">
          <img
            alt="CDU - Die Enteignungspartei"
            title="CDU - Die Enteignungspartei"
            src="../assets/img/cdu-logo.svg"
            id="logo"
            height="32"
            class="text-red h-8 block"
          />
        </a>
      </div>
    </div>
    <div
      id="sharkmenu"
      class="
        w-full
        h-9
        relative
        flex
        justify-end
        lg:justify-between
        items-center
        whitespace-pre-wrap
        pr-0
        lg:pr-6
      "
    >
      <div
        @click="toggleMenu()"
        class="
          lg:hidden
          lg:w-0
          uppercase
          cursor-pointer
          text-sm
          font-bold
          leading-4
          tracking-widest
          menu-btn
        "
      >
        Menü
      </div>
      <nav
        :class="{ flex: showMenu }"
        class="w-full h-9 flex-col lg:flex lg:flex-row lg:items-center"
      >
        <ul
          class="
            w-full
            order-2
            lg:order-1
            flex flex-col
            lg:flex-row
            items-start
            lg:items-center
            uppercase
            flex-grow
            menu
          "
        >
          <li class="py-2 lg:py-5 px-3 font-semibold lg:font-normal">
            <a @click="toggleMenu()" href="#enteignungen">Enteignungen</a>
          </li>
          <li class="py-2 lg:py-5 px-3 font-semibold lg:font-normal">
            <a @click="toggleMenu()" href="#einschaetzungen">Einschätzungen</a>
          </li>
          <li class="py-2 lg:py-5 px-3 font-semibold lg:font-normal">
            <a @click="toggleMenu()" href="#forderungen">Forderungen</a>
          </li>
        </ul>
        <a
          href="https://www.facebook.com/citycdu/"
          target="_blank"
          class="
            flex
            w-5
            order-1
            lg:order-2
            py-5
            px-5
            lg:py-0
            lg:px-0
            social-icon
          "
          ><i class="fab fa-facebook-f text-lg leading-4"></i
        ></a>
      </nav>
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
    rgba(theme("colors.primary"), 0.8),
    rgba(theme("colors.primary"), 0)
  );
}
</style>
