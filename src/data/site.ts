import type { CategoryId } from "./types";

/** Todo el texto editable del sitio vive acá. */
export const site = {
  name: "Melina Lezcano",
  firstName: "Melina",
  lastName: "Lezcano",
  handle: "@melifotea",
  instagram: "https://www.instagram.com/melifotea",
  whatsapp: {
    display: "+54 9 11 7673-6978",
    url: "https://wa.me/5491176736978",
  },
  role: "Fotografía",
  intro:
    "Momentos reales, platos que dan hambre y productos que se sienten. Fotografía cálida y cercana para casamientos, eventos, gastronomía, deportes y marcas.",
  about: {
    title: "Hola, soy Meli",
    paragraphs: [
      "Soy Melina, me recibí hace 3 años como profesional en la Escuela Pixelar, pero me dedico a fotografiar desde hace más de 8 años. Cuento con experiencias en diferentes rubros, especialmente en eventos sociales, como trabajadora y voluntaria.",
      "Soy muy alegre, compañera, sé trabajar sola y en equipo. Me dedico a que mis fotos tengan una entrega excelente y eso me desafía. Siempre estoy dispuesta a aprender y mirar con alegría lo que se propone.",
    ],
  },
  verse: {
    text: "Para que vean y conozcan, y adviertan y entiendan todos, que la mano del Señor hace esto, y el Santo de Israel lo creó.",
    ref: "Isaías 41:20",
  },
} as const;

/** Foto de perfil (public/melina.webp). */
export const profilePhoto = {
  src: "/melina.webp",
  width: 1600,
  height: 2400,
  alt: "Melina Lezcano sonriendo con su cámara colgada al cuello",
  blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAADaADAAQAAAABAAAAFAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgAFAANAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMABgYGBgYGCgYGCg4KCgoOEg4ODg4SFxISEhISFxwXFxcXFxccHBwcHBwcHCIiIiIiIicnJycnLCwsLCwsLCwsLP/bAEMBBwcHCwoLEwoKEy4fGh8uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLv/dAAQAAf/aAAwDAQACEQMRAD8A+Z7DT5NQmeKNlTZGzkt0wvb8ao12Oi38Fhpl1DIg8+RlxuXO5cEEL6NzxXPapbmC+ljVSAG47/y4qYzu2jonRUacZp6/kf/Q8R16KNLlIkGF8gycf3s9arpaxbFIyMgE4JHarniH/j9T/r1P8zTE+4v+6P5V5EZNU42Z7cop1ZXR/9k=",
};

export type Category = {
  id: CategoryId;
  number: string;
  title: string;
  /** Nombre corto para el menú (opcional). */
  short?: string;
  kicker: string;
  blurb: string;
  /** Slug del archivo usado como portada. */
  cover: string;
  /**
   * Texto alternativo de cada foto, por slug del archivo.
   * El orden de las fotos es el de la carpeta original (ver src/data/photos.ts).
   */
  alts: Record<string, string>;
};

export const categories: Category[] = [
  {
    id: "casamiento",
    number: "01",
    title: "Casamientos",
    kicker: "El sí, las manos, la fiesta",
    blurb:
      "Una historia contada desde adentro: los nervios antes del altar, el anillo, el abrazo y el festejo.",
    cover: "dsc-0684",
    alts: {
      "dsc-0186": "Primer plano de las manos colocando el anillo de bodas",
      "dsc-0218": "El novio sonríe mientras sostiene el anillo frente a la novia",
      "dsc-0268-2": "Invitados mirando la ceremonia bajo un arco de flores rojas y blancas",
      "dsc-0310": "Una Biblia envuelta con moño, sostenida en la palma de la mano",
      "dsc-0467-2": "Los novios se besan con el ramo de flores blancas",
      "dsc-0684": "Los recién casados festejan con los brazos en alto por el pasillo rojo",
      "dsc-6470": "Manos colocando un anillo durante una ceremonia",
      "dsc-6773": "Una pareja recién casada ríe bajo una lluvia de pétalos a la salida",
    },
  },
  {
    id: "social",
    number: "02",
    title: "Social",
    kicker: "Eventos, cumpleaños y comunidad",
    blurb:
      "Fiestas, encuentros, obras y acciones solidarias. Gente de verdad, risas de verdad, sin poses.",
    cover: "dsc-0479",
    alts: {
      "9071e58a-6fed-49e9-bd5e-bb31bd285a30": "Una nena con vestido rosa posa con los brazos cruzados en un escenario",
      "c5fcb32c-56bb-4fbd-bcac-87d914aeb8aa": "Una actriz con vestido amarillo canta en el escenario junto a nenas bailarinas",
      "dsc-0038": "Mesa dulce con cupcakes decorados",
      "dsc-0479": "Mujeres con collares de flores sonríen en un festejo al aire libre",
      "dsc-0559": "Un hombre con sombrero de colores ríe rodeado de su familia",
      "dsc-0931": "Una mujer recibe a chicos disfrazados en un cumpleaños al aire libre",
      "dsc-3077": "Voluntarios con remeras celestes atienden una mesa en la calle",
      "dsc-3155": "Voluntarios entregan ropa a vecinos en una jornada solidaria",
      "dsc-3159": "Una mujer carga a un nene durante una entrega solidaria",
      "dsc-3523": "Un voluntario entrega una bolsa a un señor mayor",
      "dsc-7043": "Chicos con la cara pintada sentados en el piso durante una fiesta",
      "dsc-7131": "Una mujer ayuda a un nene a ponerse un delantal, en blanco y negro",
      "dsc-7767": "Dos amigas se abrazan emocionadas en una fiesta",
      "dsc-7808": "Chicas bailan en la pista, en blanco y negro",
      "dsc-8686": "Un papá con anteojos de colores carga a su hija en la fiesta",
      "fcf5eb2f-66ab-433b-a6da-1a01a076ebe2": "Una nena con vestido rosa saluda en el escenario frente a un coro de chicos",
    },
  },
  {
    id: "gastronomia",
    number: "03",
    title: "Gastronomía",
    kicker: "Cafés, pastelería y mesa",
    blurb:
      "Luz, textura y apetito. Fotos para cartas, redes y lanzamientos de cafeterías y restaurantes.",
    cover: "dsc-3342",
    alts: {
      "dsc-3298": "Masas con azúcar impalpable sobre un plato",
      "dsc-3342": "Capuchino con el logo de El Greco y masas con azúcar impalpable",
      "dsc-3346": "Porción de torta de chocolate con una frutilla",
      "dsc-3362": "Sándwiches de miga de jamón, queso y huevo",
      "dsc-3388": "Plato de masas finas surtidas",
      "dsc-3399": "Masitas secas sobre una fuente con pie",
      "dsc-3406": "Facturas glaseadas sobre una fuente blanca",
      "dsc-3420": "Torta de chocolate decorada con frutillas",
      "dsc-3480": "Picada de fiambres y quesos con vino tinto y dos copas",
      "dsc-3517": "Bife con papas fritas y una botella de vino tinto",
      "dsc-3534": "Una mano corta un bife junto a papas fritas y una copa de vino",
      "dsc-3555": "Plato de pasta con crema y una copa de vino",
      "dsc-3581": "Plato de sopa crema con una cuchara",
      "dsc-7662": "Pan dulce glaseado rodeado de piñas y ramas navideñas",
      "dsc-7664": "Pan dulce navideño con frutos secos y cerezas",
      "las-aurora-10": "Manos sostienen una taza de café con arte latte",
      "las-auroras-1": "Cartel iluminado de la cafetería Las Auroras",
      "las-auroras-3": "Dos vasos de café de Las Auroras brindando",
      "las-auroras-4": "Dos limonadas en frascos de vidrio con una rodaja de limón",
      "las-auroras-6": "Dos tragos naranjas en copas sobre una barra",
      "las-auroras-7": "Vista cenital de cafés, medialuna y postre sobre una mesa oscura",
      "las-auroras-8": "Café, masitas y un licuado sobre un individual de yute",
      "las-auroras-9": "Un barista sirve leche y dibuja arte latte en una taza",
    },
  },
  {
    id: "produccion",
    number: "04",
    title: "Producción",
    kicker: "Moda y marca personal",
    blurb:
      "Estudio y locación para marcas de ropa, emprendedoras y creadores de contenido.",
    cover: "dsc-8004",
    alts: {
      "dsc-1893-2": "Tres modelos con buzos negros posan sentados sobre cubos blancos",
      "dsc-1947": "Dos modelos con buzos blanco y marrón",
      "dsc-3212": "Una mujer sentada con una notebook en un set con luces",
      "dsc-3224": "Una mujer sonríe y muestra su celular a cámara",
      "dsc-8002": "Modelo con remera negra estampada en estudio",
      "dsc-8004": "Modelo de espaldas mostrando el estampado de la remera negra",
      "dsc-8239": "Modelo con remera gris de frente en estudio",
      "dsc-8242": "Modelo de espaldas con estampa “Friday Please”",
    },
  },
  {
    id: "producto",
    number: "05",
    title: "Foto producto",
    short: "Producto",
    kicker: "Perfumes, detalles y textura",
    blurb:
      "Productos que se sienten al tacto: luz dura, sombras profundas y el brillo justo para vender.",
    cover: "dsc-6827",
    alts: {
      "dsc-3657": "Perfume Haramain Amber Oud en su caja violeta",
      "dsc-3669": "Una mano sostiene el perfume Hayaati de Lattafa",
      "dsc-3723": "Perfume dorado en su caja, sostenido por una mano con anillo",
      "dsc-3766": "Caja del perfume Vintage Radio sostenida con las dos manos",
      "dsc-3807": "Perfume Asad Bourbon de Lattafa en una barbería",
      "dsc-3832": "Perfume blanco y dorado sostenido frente a un espejo de barbería",
      "dsc-6827": "Perfume de terciopelo azul con tapa dorada en forma de ojo",
      "dsc-6840": "Perfume rosa en su caja roja",
      "dsc-6853": "Frasco de perfume con forma de gota sostenido a contraluz",
      "dsc-6858": "Perfume Yara amarillo de Lattafa",
      "dsc-6869": "Perfume Yara rosa de Lattafa",
      "dsc-6880": "Perfume con borla negra sostenido con las dos manos",
      "dsc-6904": "Perfume dorado Bharara Niche en su caja negra",
      "dsc-6915": "Perfume Khamrah Qahwa de Lattafa saliendo de su caja",
    },
  },
  {
    id: "deportes",
    number: "06",
    title: "Deportes",
    kicker: "Fútbol, entrenamiento y pasión",
    blurb:
      "La pelota, el esfuerzo y los festejos. Escuelitas, torneos y entrenamientos contados desde la cancha.",
    cover: "dsc-6202",
    alts: {
      "dsc-4017": "Chicos juegan un partido de futsal en un gimnasio",
      "dsc-4040": "Un arquero se tira al piso para atajar",
      "dsc-4481": "Dos chicos disputan la pelota con las camisetas 32 y 10",
      "dsc-4700": "Un chico con anteojos conduce la pelota en un partido de futsal",
      "dsc-4856": "Dos compañeros festejan un gol saltando juntos",
      "dsc-5750": "Chicos juegan al fútbol frente a un mural de Juniors",
      "dsc-5786": "Dos chicos pelean la pelota en una cancha al aire libre",
      "dsc-5802": "Un chico de camiseta azul gambetea entre rivales",
      "dsc-5815": "Un chico se prepara para sacar un lateral",
      "dsc-6202": "Un chico de camiseta azul saca un lateral a contraluz",
      "dsc-6978": "Un chico controla la pelota frente al cartel de Formando Cracks",
      "dsc-7071": "Un chico descansa con las manos en las rodillas junto a la pelota",
      "dsc-7113": "Un chico hace ejercicios de coordinación en una escalera de agilidad",
      "dsc-7258-2": "Chicos escuchan las indicaciones del entrenador",
      "dsc-7375": "Un entrenador muestra un ejercicio en la cancha de césped sintético",
      "dsc-7393": "Dos chicos posan en la cancha, uno con la camiseta de Boca",
      "dsc-7400": "Un entrenador le da indicaciones a un chico en la cancha",
    },
  },
];

/** Fotos para el collage del hero: [categoría, slug]. */
export const heroPhotos: [CategoryId, string][] = [
  ["casamiento", "dsc-0684"],
  ["gastronomia", "las-aurora-10"],
  ["produccion", "dsc-3224"],
];
