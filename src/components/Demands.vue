<template>
  <section id="forderungen" class="w-screen bg-white py-16">
    <div class="max-w-max xl:max-w-xl mx-auto px-5">
      <h2
        class="
          max-w-max
          xl:max-w-xl
          mx-auto
          font-black
          text-3xl
          leading-9
          tracking-wide
          uppercase
        "
      >
        Umdenken und voranschreiten
      </h2>
      <p class="mt-12">
        Als Arbeitskreis "Union für Eigentum" in der CDU
        Charlottenburg-Wilmersdorf begrüßen wir ausdrücklich den
        <a
          href="file:///Users/Romanowitsch/Downloads/7397-2019-04-26-bpt-entschieden-gegen-enteignung-durch-vergesellschaftung-bauen-statt-klauen.pdf"
          target="_blank"
          title="Beschluss des 70. Ord. Bundesparteitags der FDP, Berlin, 26.bis 28.April 2019"
          class="text-secondary underline hover:no-underline"
          >Beschluss der FDP zur Abschaffung des Artikel 15 Grundgesetz</a
        >. Er bildet eine solide Grundlage sowohl für gemeinsame Sondierungen in
        Regierungsverantwortung als auch für einen überparteilichen Konsens
        bürgerlicher Parteien im Sinne einer werteorientierten und
        marktgerechten Demokratie.
      </p>
      <br />
      <p>
        Mit Rückblick auf das Regierungshandeln unserer Partei und der damit
        verbundenen Verantwortung für die Zukunft unseres Landes und seiner
        Bürger müssen wir jedoch noch einen Schritt weiter gehen. Der wirksame
        Schutz des Privateigentums unserer Mitbürger im Allgemeinen sowie der
        Investoren, Immobilien- und Grundstücksbesitzer im Besonderen ist der
        CDU seit jeher ein Kernanliegen. Deshalb werden wir uns zusätzlich für
        eine Gesetzesinitiative seitens der Union zur Abschaffung der
        Enteignungsgrundlagen in Artikel 14 Grundgesetz sowie in Paragraph 19
        des Bundesfernstraßengesetzes einsetzen. Konkret fordern wir die jeweils
        ersatzlose Streichung von Absatz 3 des Art. 14 GG sowie von Absatz 3 des
        § 19 FStrG.
      </p>
      <br />
      <p>
        Als Union müssen wir zukünftig auf Enteignungen beim Bau von Autobahnen
        und Fernstraßen verzichten. Um dabei die Fortführung des Ausbaus der
        Infrastruktur für den Individualverkehr weiterhin zu gewährleisten,
        werden wir mit betroffenen Grundstücks- und Immobilieneigentümern in
        Kaufverhandlungen treten. Anders als bisher werden keine
        Entschädigungssummen unter Marktwert als Gegenleistung für die Hinnahme
        staatlichen Zwangs ausgezahlt. Vielmehr wird wie in allen Bereichen des
        Marktes üblich ein angemessener Kaufpreis vereinbart und somit die
        Vertragsfreiheit gleichermaßen bewahrt wie die Achtung und der Respekt
        vor privatem Eigentum.
      </p>
    </div>
  </section>
</template>

<script lang="ts">
import { ref, defineComponent } from "vue";
export default defineComponent({
  name: "Demands",
  props: {},
  setup: () => {
    const count = ref(0);
    return { count };
  },
});
</script>

<style scoped>
.columns {
  columns: 2 50%;
}
</style>
