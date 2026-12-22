import type { CategoryId } from "./types";

/** Todo el texto editable del sitio vive acá. */
export const site = {
  name: "Melina Lezcano",
  firstName: "Melina",
  lastName: "Lezcano",
  handle: "@melifotea",
  instagram: "https://www.instagram.com/melifotea",
  role: "Fotografía",
  intro:
    "Momentos reales, platos que dan hambre y productos que se sienten. Fotografía cálida y cercana para casamientos, eventos, gastronomía y marcas.",
  verse: {
    text: "Para que vean y conozcan, y adviertan y entiendan todos, que la mano del Señor hace esto, y el Santo de Israel lo creó.",
    ref: "Isaías 41:20",
  },
} as const;

export type Category = {
  id: CategoryId;
  number: string;
  title: string;
  kicker: string;
  blurb: string;
  /** Slug del archivo usado como portada en el índice. */
  cover: string;
  /** Orden curado: [slug del archivo, texto alternativo]. */
  order: [string, string][];
};

export const categories: Category[] = [
  {
    id: "casamiento",
    number: "01",
    title: "Casamientos",
    kicker: "El sí, las manos, la fiesta",
    blurb:
      "Una historia contada desde adentro: los nervios antes del altar, el anillo, el abrazo y el festejo.",
    cover: "dsc-0467-2",
    order: [
      ["dsc-0268-2", "Invitados mirando la ceremonia bajo un arco de flores rojas y blancas"],
      ["dsc-0218", "El novio sonríe mientras sostiene el anillo frente a la novia"],
      ["dsc-0186", "Primer plano de las manos colocando el anillo de bodas"],
      ["dsc-0193", "La novia habla al micrófono durante la ceremonia, junto al novio y el pastor"],
      ["dsc-0310", "Una Biblia envuelta con moño, sostenida en la palma de la mano"],
      ["dsc-0467-2", "Los novios se besan con el ramo de flores blancas"],
      ["dsc-0684", "Los recién casados festejan con los brazos en alto por el pasillo rojo"],
    ],
  },
  {
    id: "social",
    number: "02",
    title: "Social",
    kicker: "Eventos, cumpleaños y comunidad",
    blurb:
      "Fiestas, encuentros y acciones solidarias. Gente de verdad, risas de verdad, sin poses.",
    cover: "dsc-7767",
    order: [
      ["dsc-7767", "Dos amigas se abrazan emocionadas en una fiesta"],
      ["dsc-0479", "Mujeres con collares de flores sonríen en un festejo al aire libre"],
      ["dsc-3155", "Voluntarios entregan ropa a vecinos en una jornada solidaria"],
      ["dsc-7134", "Un nene con gorro de chef y una mujer muestran una bandeja de comida"],
      ["dsc-3069", "Varias personas leen juntas en una reunión al aire libre"],
      ["dsc-7813", "Dos chicas abrazadas sonríen en blanco y negro"],
      ["dsc-3159", "Una mujer carga a un nene durante una entrega solidaria"],
      ["dsc-0038", "Mesa dulce con cupcakes decorados"],
      ["dsc-7043", "Chicos con la cara pintada sentados en el piso durante una fiesta"],
      ["dsc-3287", "Bolsa solidaria de la organización T-Ayudo sobre una butaca"],
      ["dsc-1033", "Familias y animadores disfrazados posan en un cumpleaños al aire libre"],
      ["dsc-3233", "Voluntarios saludan a las personas que llegan a la jornada"],
      ["dsc-7349", "Animador con trajes de luces LED en una fiesta"],
      ["dsc-0931", "Una mujer recibe a chicos disfrazados en un cumpleaños al aire libre"],
      ["dsc-3523", "Un voluntario entrega una bolsa a un señor mayor"],
      ["dsc-7131", "Una mujer ayuda a un nene a ponerse un delantal, en blanco y negro"],
      ["dsc-0559", "Un hombre con sombrero de colores ríe rodeado de su familia"],
      ["dsc-3077", "Voluntarios con remeras celestes atienden una mesa en la calle"],
      ["dsc-3320", "Una mujer acomoda paquetes junto a una mesa decorada con corazones"],
      ["dsc-3508", "Fila de personas recibiendo bolsas en una entrega solidaria"],
      ["dsc-7808", "Chicas bailan en la pista, en blanco y negro"],
      ["dsc-7230", "Grupo bailando y aplaudiendo en un cumpleaños con globos"],
      ["dsc-8686", "Un papá con anteojos de colores carga a su hija en la fiesta"],
    ],
  },
  {
    id: "gastronomia",
    number: "03",
    title: "Gastronomía",
    kicker: "Cafés, pastelería y mesa",
    blurb:
      "Luz, textura y apetito. Fotos para cartas, redes y lanzamientos de cafeterías y restaurantes.",
    cover: "dsc-1321",
    order: [
      ["dsc-0881-2", "Manos sostienen una taza de café con arte latte"],
      ["dsc-0958", "Vista cenital de cafés, medialuna y tarta sobre mesa oscura"],
      ["dsc-1321", "Se sirve chocolate caliente sobre vasos bañados en chocolate"],
      ["dsc-3349", "Torta de chocolate con frutillas y una porción servida"],
      ["dsc-1032", "Dos tragos naranjas en copas sobre una barra"],
      ["dsc-3342", "Capuchino con logo y masas con azúcar impalpable"],
      ["dsc-3472", "Se sirve vino tinto junto a una tabla de fiambres"],
      ["dsc-0934", "Café con leche y facturas vistos desde arriba"],
      ["dsc-7662", "Pan dulce glaseado rodeado de piñas y ramas navideñas"],
      ["dsc-3555", "Plato de pasta con crema y una copa de vino"],
      ["dsc-1294", "Café, jugo de naranja y alfajor de avena"],
      ["dsc-9214", "Jugo de naranja y tostado frente a un cartel de neón"],
      ["dsc-3420", "Torta de chocolate decorada con frutillas"],
      ["dsc-3581", "Plato de sopa crema con una cuchara"],
      ["dsc-1410", "Café con arte latte en taza con borde de chocolate"],
      ["dsc-7664", "Pan dulce navideño con frutos secos y cerezas"],
      ["dsc-7777", "Primer plano de un pan dulce glaseado"],
    ],
  },
  {
    id: "produccion",
    number: "04",
    title: "Producción",
    kicker: "Moda, producto y marca personal",
    blurb:
      "Estudio y locación para marcas de ropa, emprendedoras y creadores de contenido.",
    cover: "dsc-1893-2",
    order: [
      ["dsc-1893-2", "Tres modelos con buzos negros posan sentados sobre cubos blancos"],
      ["dsc-8002", "Modelo con remera negra estampada en estudio"],
      ["dsc-3224", "Una mujer sonríe y muestra su celular a cámara"],
      ["dsc-8004", "Modelo de espaldas mostrando el estampado de la remera"],
      ["dsc-1947", "Dos modelos con buzos blanco y marrón"],
      ["dsc-8239", "Modelo con remera gris de frente en estudio"],
      ["dsc-3212", "Una mujer sentada con una notebook en un set con luces"],
      ["dsc-8242", "Modelo de espaldas con estampa “Friday Please”"],
    ],
  },
];

/** Fotos para el collage del hero: [categoría, slug]. */
export const heroPhotos: [CategoryId, string][] = [
  ["casamiento", "dsc-0684"],
  ["gastronomia", "dsc-0881-2"],
  ["produccion", "dsc-3224"],
];
