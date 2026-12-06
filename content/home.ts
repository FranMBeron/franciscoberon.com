import type { Locale } from "@/lib/i18n"

/**
 * Copy for the home page sections, per language.
 *
 * PLACEHOLDER: "How I Think" is still draft copy written to show the layout.
 * Replace it with your own (in both languages), then set `isPlaceholder` to
 * false to remove the small "placeholder" tag on the page.
 */

interface HomeCopy {
  whoIAm: { isPlaceholder: boolean; lead: string; paragraphs: string[] }
  howIThink: { isPlaceholder: boolean; intro: string; principles: { title: string; body: string }[] }
}

export const home: Record<Locale, HomeCopy> = {
  en: {
    whoIAm: {
      isPlaceholder: false,
      lead: "It’s a strange question to answer for someone who identifies with ambiguity and a wide range of interests.",
      paragraphs: [
        "I was born and raised in Argentina, thinking about the world and watching more TV shows than I’d like to admit. In my early twenties I had the chance to see many places, near and far, and to live in some of them: I spent time in Copenhagen and Mar del Plata, and today I live in Buenos Aires.",
        "My relationship with technology and engineering goes back as far as I can remember, and it eventually led me to work in it. Two years ago I decided to pursue a career that brings me closer to working at the frontier of creation and knowledge.",
        "Maybe it’s my relationship with fiction, my love of travel and taking risks, or perhaps my Mediterranean ancestry, but my nerdy side lives alongside a strong pull toward history, philosophy, music and film. I like thinking about things without an ultimate practical purpose, and thinking about the very idea of thinking (metacognition, as some call it).",
        "With a bit of self-managed chaos and a healthy appetite for risk, I still lead a fairly orderly life: I train, read a lot, and feed my interests (historical, philosophical, geopolitical) from many angles.",
      ],
    },
    howIThink: {
      isPlaceholder: true,
      intro: "A few working principles, held loosely and revised often.",
      principles: [
        {
          title: "Start from what is true, not what is usual.",
          body: "Most constraints are inherited habits. Before optimizing a solution, I try to check whether the problem is the one I think it is.",
        },
        {
          title: "Write to find out what I think.",
          body: "An idea that cannot survive a page of plain prose is not ready. Writing is how I test my own reasoning before anyone else has to.",
        },
        {
          title: "Range first, then depth.",
          body: "Ideas travel well between fields. The best tool for a hard problem is often borrowed from somewhere that seems unrelated.",
        },
        {
          title: "Stay wrong for less time.",
          body: "Being wrong is unavoidable; staying wrong is optional. Short feedback loops and honest notes are how I keep the second one rare.",
        },
      ],
    },
  },
  es: {
    whoIAm: {
      isPlaceholder: false,
      lead: "Es una pregunta bastante particular para alguien que se identifica con la ambigüedad y con una amplia variedad de intereses.",
      paragraphs: [
        "Nací y crecí en Argentina, pensando en el mundo y mirando más series de las que me gustaría admitir. A principios de mis veintes tuve la oportunidad de conocer muchos lugares, cercanos y lejanos, y de vivir en algunos de ellos: pasé por Copenhague y Mar del Plata, y hoy vivo en Buenos Aires.",
        "Mi relación con la tecnología y la ingeniería viene desde que tengo uso de razón, y terminó llevándome a trabajar de esto. Hace dos años decidí perseguir una carrera que me acerque a trabajar en la frontera de la creación y el conocimiento.",
        "Supongo que por mi relación con la ficción, el gusto por viajar y tomar riesgos, y quizás la ascendencia mediterránea, mi lado nerd convive con una fuerte atracción por la historia, la filosofía, la música y el cine. Me gusta pensar las cosas sin un fin utilitario, y pensar sobre la idea misma de pensar (metacognición, le dicen).",
        "Con un poco de caos autoadministrado y baja aversión al riesgo, igual llevo una vida bastante ordenada: entreno, leo mucho y alimento mis intereses (históricos, filosóficos, geopolíticos) desde muchos ángulos.",
      ],
    },
    howIThink: {
      isPlaceholder: true,
      intro: "Algunos principios de trabajo, sostenidos con soltura y revisados seguido.",
      principles: [
        {
          title: "Partir de lo que es cierto, no de lo habitual.",
          body: "La mayoría de las restricciones son hábitos heredados. Antes de optimizar una solución, trato de comprobar si el problema es el que creo que es.",
        },
        {
          title: "Escribir para descubrir qué pienso.",
          body: "Una idea que no sobrevive a una página de prosa simple no está lista. Escribir es mi forma de poner a prueba mi razonamiento antes de que otro tenga que hacerlo.",
        },
        {
          title: "Primero amplitud, después profundidad.",
          body: "Las ideas viajan bien entre disciplinas. La mejor herramienta para un problema difícil muchas veces viene de un lugar que parece no tener relación.",
        },
        {
          title: "Estar equivocado menos tiempo.",
          body: "Equivocarse es inevitable; seguir equivocado es opcional. Ciclos de feedback cortos y notas honestas son la forma de que lo segundo sea raro.",
        },
      ],
    },
  },
}
