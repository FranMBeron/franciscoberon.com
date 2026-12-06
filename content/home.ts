import type { Locale } from "@/lib/i18n"

/** Copy for the home page sections, per language. */

interface HomeCopy {
  whoIAm: { paragraphs: string[] }
  howIThink: { paragraphs: string[] }
}

export const home: Record<Locale, HomeCopy> = {
  en: {
    whoIAm: {
      paragraphs: [
        "It’s a strange question to answer for someone who identifies with ambiguity and a wide range of interests.",
        "I was born and raised in Argentina, thinking about the world and watching more TV shows than I’d like to admit. In my early twenties I had the chance to see many places, near and far, and to live in some of them: I spent time in Copenhagen and Mar del Plata, and today I live in Buenos Aires.",
        "My relationship with technology and engineering goes back as far as I can remember, and it eventually led me to work in it. Two years ago I decided to pursue a career that brings me closer to working at the frontier of creation and knowledge.",
        "Maybe it’s my relationship with fiction, my love of travel and taking risks, or perhaps my Mediterranean ancestry, but my nerdy side lives alongside a strong pull toward history, philosophy, music and film. I like thinking about things without an ultimate practical purpose, and thinking about the very idea of thinking (metacognition, as some call it).",
        "With a bit of self-managed chaos and a healthy appetite for risk, I still lead a fairly orderly life: I train, read a lot, and feed my interests (historical, philosophical, geopolitical) from many angles.",
      ],
    },
    howIThink: {
      paragraphs: [
        "Understanding how I operate mentally is one of my most personal pursuits. It’s what inspires, for example, the phrase “Thinking about thinking” you see on the left side of this site.",
        "I think understanding how we think is an ongoing search, something that by definition can never reach a final answer. The way we think is shaped by our experiences and how we interpret them, by subjective and irrational feelings, and by environmental factors that are always shifting, not to mention the limits of our own metacognition.",
        "But don’t get me wrong: this heading exists for a reason. I think what matters isn’t building a framework for how one thinks, but choosing where to think from. For me, that place has two layers.",
        "The first is systems, as a way of bringing order to ideas. That’s where my particular fondness for game theory comes from: being able to reason through a situation in an orderly way is extremely useful, even if we don’t always have time for it.",
        "The second, and the one that’s always present, is being clear about what I consider wrong. Claiming to have a definitive list of what’s right would be naive and would run up against the complexity of the world, but we can at least use our values to limit the options we’d be willing to act on. Systems bring order to my thinking within that boundary, and when time and circumstances force me to act without theorizing, the boundary is still there.",
        "And what are those values for me? Transparency, which game theory itself justifies: in a repeated game, being credible ends up being a strategic advantage. Empathy, as a tool for connection that leads us to humility, and humility, which lets us grow by being aware of what we lack. And self-confidence (sometimes to the point of absurdity), which gives us the drive to go after what we don’t have but want.",
        "Luckily, this list isn’t closed. It keeps growing with other truths of my own that I find along the way, like “Take risks to win” or “Fake it till you make it.” That last one argues a bit with transparency, though the person it fools is yourself, not others. And I like that it does: expecting everything I think and do to fit into a perfectly coherent order would be, once again, naive. That tension is human too, perhaps all too human.",
      ],
    },
  },
  es: {
    whoIAm: {
      paragraphs: [
        "Es una pregunta bastante particular para alguien que se identifica con la ambigüedad y con una amplia variedad de intereses.",
        "Nací y crecí en Argentina, pensando en el mundo y mirando más series de las que me gustaría admitir. A principios de mis veintes tuve la oportunidad de conocer muchos lugares, cercanos y lejanos, y de vivir en algunos de ellos: pasé por Copenhague y Mar del Plata, y hoy vivo en Buenos Aires.",
        "Mi relación con la tecnología y la ingeniería viene desde que tengo uso de razón, y terminó llevándome a trabajar de esto. Hace dos años decidí perseguir una carrera que me acerque a trabajar en la frontera de la creación y el conocimiento.",
        "Supongo que por mi relación con la ficción, el gusto por viajar y tomar riesgos, y quizás la ascendencia mediterránea, mi lado nerd convive con una fuerte atracción por la historia, la filosofía, la música y el cine. Me gusta pensar las cosas sin un fin utilitario, y pensar sobre la idea misma de pensar (metacognición, le dicen).",
        "Con un poco de caos autoadministrado y baja aversión al riesgo, igual llevo una vida bastante ordenada: entreno, leo mucho y alimento mis intereses (históricos, filosóficos, geopolíticos) desde muchos ángulos.",
      ],
    },
    howIThink: {
      paragraphs: [
        "Entender cómo opero a nivel mental es una de mis búsquedas más personales. Es, por ejemplo, lo que inspira la frase “Pensando sobre pensar” que ves al costado izquierdo de esta web.",
        "Creo que entender cómo pensamos es una búsqueda continua, algo que por definición nunca puede llegar a una respuesta última. Nuestra forma de pensar está afectada por las experiencias y cómo las interpretamos, por sentimientos subjetivos e irracionales y por factores del entorno que siempre están cambiando, además de los propios límites de nuestra metacognición.",
        "Pero no me malinterpretes: este título existe por algo. Creo que lo importante no es armar un framework de cómo uno piensa, sino elegir desde qué lugar pensar. Para mí, ese lugar tiene dos capas.",
        "La primera son los sistemas, como forma de darles orden a las ideas. De ahí viene mi gusto especial por la teoría de juegos: poder teorizar una situación de forma ordenada es sumamente útil, aunque no siempre tengamos tiempo para hacerlo.",
        "La segunda, y la que está siempre presente, es tener claro qué considero incorrecto. Pretender tener una lista definitiva de lo que está bien sería ingenuo y chocaría contra la complejidad del mundo, pero al menos podemos usar nuestros valores para limitar las opciones que estaríamos dispuestos a ejecutar. Los sistemas ordenan lo que pienso dentro de ese límite, y cuando el tiempo y las circunstancias me obligan a actuar sin poder teorizar, el límite sigue ahí.",
        "¿Y cuáles son esos valores en mi caso? La transparencia, que la misma teoría de juegos justifica: en un juego que se repite, ser creíble termina siendo una ventaja estratégica. La empatía, como herramienta de conexión que nos lleva a la humildad, y la humildad, que nos permite crecer siendo conscientes de lo que nos falta. Y la autoconfianza (a veces hasta absurda), que nos da el impulso para conquistar eso que no tenemos pero queremos.",
        "Por suerte, esta lista no está cerrada. Se va nutriendo de otras verdades propias que encuentro en el camino, como “Take risks to win” o “Fake it till you make it”. Esta última discute un poco con la transparencia, aunque a quien engaña es a uno mismo, no a los demás. Y me gusta que sea así: esperar que todo lo que pienso y hago encaje en un orden perfectamente coherente sería, otra vez, ingenuo. Esa tensión también es humana, tal vez demasiado humana.",
      ],
    },
  },
}
