<template>
  <header
    class="
      fixed
      h-9
      w-screen
      z-50
      flex
      justify-between
      items-center
      bg-secondary
      text-white
    "
  >
    <!-- Logo -->
    <a
      href="/"
      title="Union für Eigentum | Arbeitskreis in der CDU Charlottenburg-Wilmersdorf"
      class="relative block h-full bg-black logo-wrapper"
    >
      <img
        alt="Union für Eigentum | Arbeitskreis in der CDU Charlottenburg-Wilmersdorf"
        title="Union für Eigentum | Arbeitskreis in der CDU Charlottenburg-Wilmersdorf"
        src="../assets/img/logo.svg"
        id="logo"
      />
      <img
        src="../assets/img/skew.svg"
        class="skew absolute h-full w-auto top-0 right-0"
        id="skew"
      />
    </a>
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
          <li class="py-2 lg:py-5 px-3 font-semibold lg:font-normal">
            <a @click="toggleMenu()" href="#ueber-uns">Über uns</a>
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
@screen lg {
  header,
  #sharkmenu,
  nav {
    height: 60px;
  }
}

.logo-wrapper {
  min-width: 141px;
}
@screen lg {
  .logo-wrapper {
    min-width: 192px;
  }
}

#logo {
  width: calc(140px - 40px);
  padding-top: 10px;
  margin-left: 20px;
}
@screen lg {
  #logo {
    @apply ml-5;
    width: 135px;
    padding-top: 15px;
  }
}
.menu {
  letter-spacing: 1.8px;
  font-size: 18px;
  padding-left: 6px;
  padding-right: 6px;
}
@screen lg-down {
  /* Hamburger Icon */
  .menu-btn {
    @apply pl-4;
    @apply pr-10;
    @apply text-sm;
  }
  .menu-btn::before,
  .menu-btn::after {
    content: "";
    @apply block;
    @apply box-content;
    @apply border-t;
    @apply border-t-2;
    @apply border-solid;
    @apply border-white;
    @apply absolute;
    height: 3px;
    width: 22px;
    right: 10px;
    top: 22px;
  }
  .menu-btn::after {
    @apply border-b;
    @apply border-b-2;
    @apply border-solid;
    @apply border-white;
    top: 12px;
  }

  .menu-btn + nav {
    @apply absolute;
    @apply bg-primary;
    @apply border-t;
    @apply border-solid;
    @apply h-auto;
    @apply py-3;
    @apply right-0;
    @apply w-screen;
    top: 35px;
    border-top-color: rgb(110, 110, 110);
  }
  .menu-btn + nav > .menu {
    @apply bg-primary;
  }
  .menu-btn + nav:not(.flex) {
    @apply hidden;
  }
  .social-icon {
    @apply font-semibold;
    @apply px-5;
    @apply mt-px;
    @apply mb-3;
    @apply text-base;
    margin-left: 3px;
  }
}
</style>
