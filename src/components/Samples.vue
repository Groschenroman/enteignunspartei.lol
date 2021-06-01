<template>
  <section id="beispiele" class="w-screen bg-gray-light py-16">
    <div class="container mx-auto px-5">
      <p>
        Dass das Wohl der Allgemeinheit beim Bau einer länderverbindenden
        Bundesstraße höher wiegt als das private Eigentumsrecht einer Person an
        einem Stück Land, ist völlig einleuchtend.
      </p>
      <p class="mt-12">
        <strong
          >Für die Union beginnt und endet das Wohl der Allgemeinheit allerdings
          auf dem Asphalt.</strong
        >
        <br />
        <span class="font-mono bg-white py-1 px-2">ODER:</span>
        <br />
        <strong
          >Für die Union beschränkt sich das Wohl der Allgemeinheit allerdings
          auf das Fahren schneller Autos.</strong
        >
      </p>
      <p class="mt-12">
        Denn was sie für Autofahrer*innen aktiv durchsetzt, will die Union ums
        Verrecken nicht für Mieter*innen gelten lassen. Deshalb bedient sie sich
        eines
        <a
          href="https://info.cdu-fraktion-berlin.de/de/eigentum-schuetzen"
          target="_blank"
          title="Anti-Volksbegehren Seite der Berliner CDU-Fraktion"
          class="text-primary underline hover:no-underline"
        >
          scharfen, ideologischen Tons</a
        >
        und
        <a
          href="https://mitmachen.cdu.berlin/enteignung-stoppen/#lp-pom-text-695"
          target="_blank"
          title="Anti-Volksbegehren Seite der Berliner CDU-Fraktion"
          class="text-primary underline hover:no-underline"
        >
          falschen Tatsachenbehauptungen</a
        >
        bei ihrem Kreuzzug gegen das Berliner Volksbegehren
        <a
          href="https://www.dwenteignen.de"
          target="_blank"
          title="Berliner Volksbegehren »Deutsche Wohnen & Co. Enteignen«"
          class="text-primary underline hover:no-underline"
        >
          „Deutsche Wohnen & Co enteignen“.</a
        >
      </p>
      <p class="mt-12">
        Enteignungen für Hundertausende Mieter*innen als sozialistisches
        Teufelszeug zu diffamieren, entblößt die verlogene Haltung der CDU zu
        ihrem eigenen konkreten Handeln.
      </p>
      <h3
        class="
          max-w-max
          xl:max-w-xl
          font-black
          text-3xl
          leading-9
          tracking-wide
          uppercase
          mt-12
        "
      >
        3 Beispiele
      </h3>
      <hr
        class="
          mt-12
          relative
          border-t border-gray-dark
          w-full
          sm:w-4/5
          mx-auto
          divider
        "
      />
      <p class="mt-12">
        Erst im Oktober 2020 beschloss die hessische CDU zusammen mit den Grünen
        eine Neufassung des Hessischen Enteignungsgesetzes. Enteignet werden
        könne demnach, um
        <a
          href="http://starweb.hessen.de/cache/DRS/20/9/03459.pdf"
          target="_blank"
          title="Gesetzentwurf der Hessischen Landesregierung zur Änderung des Enteignungsgesetzes vom 25.08.2020"
          class="text-primary underline hover:no-underline"
        >
          „Vorhaben zu verwirklichen, die dem Wohle der Allgemeinheit dienen,
          insbesondere Einrichtungen für den Sport, das Gesundheitswesen und
          andere soziale Zwecke“</a
        >. Schon vor der Gesetzesänderung wurde in Hessen
        <a
          href="https://www.fr.de/hessen/hessen-enteignungen-grund-boden-sind-alltag-12820169.html"
          target="_blank"
          title="Enteignungen sind in Hessen Alltag | Frankfurter Rundschau vom 16.07.2019"
          class="text-primary underline hover:no-underline"
        >
          fast monatlich enteignet.
        </a>
      </p>
      <hr
        class="
          mt-12
          relative
          border-t border-gray-dark
          w-full
          sm:w-4/5
          mx-auto
          divider
        "
      />
      <p class="mt-12">
        Dass der "Mietendeckel" genannte Betrug von Seiten des mieterfeindlichen
        rot-rot-grünen Senats zu Fall gebracht wurde, ist Glück im Unglück. Denn
        als Konsequenz ist nicht nur die künstliche Deckelung für Mietpreise vom
        Tisch, das Urteil nährt zugleich den Boden auf dem die
        Enteignungsforderungen nun erst recht gedeihen.
      </p>
      <hr
        class="
          mt-12
          relative
          border-t border-gray-dark
          w-full
          sm:w-4/5
          mx-auto
          divider
        "
      />
      <p class="mt-12 mb-5">
        <strong class="tracking-wide"
          >Wir verstehen das als einen Angriff auf das grundgesetzlich
          verankerte Eigentumsrecht an sich.</strong
        >
        Unsere Kollegen aus der Fraktion im Berliner Abgeordnetenhaus haben mit
        der Seite
        <a
          href="https://www.eigentum-schuetzen.de/"
          target="_blank"
          title="Eigentum-Schützen"
          class="text-primary underline hover:no-underline"
          >www.eigentum-schuetzen.de</a
        >
        einen wichtigen Beitrag zum gesellschaftlichen Diskurs über Enteignung
        und den Wert des Privateigentums geleistet. Doch wir dürfen und können
        uns vor der innerparteilichen Debatte in diesem Punkt nicht länger
        herumdrücken.
      </p>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class Samples extends Vue {}
</script>

<style scoped>
#beispiele {
  counter-reset: samples-counter;
}
p.first-letter::first-letter {
  @apply text-7xl;
  @apply float-left;
  @apply mr-1;
  @apply text-primary;
}
@supports (initial-letter: 1) or (-webkit-initial-letter: 1) {
  p.first-letter::first-letter {
    initial-letter: 3;
  }
}
.divider {
  counter-increment: samples-counter;
}
.divider::before {
  content: counter(samples-counter);
  @apply bg-white;
  @apply rounded-full;
  @apply border;
  @apply border-gray-dark;
  @apply font-extrabold;
  @apply font-mono;
  @apply absolute;
  @apply -top-7;
  @apply flex;
  @apply items-center;
  @apply justify-center;
  @apply h-14;
  @apply w-14;
  left: calc(50% - 1.4rem);
}
</style>
