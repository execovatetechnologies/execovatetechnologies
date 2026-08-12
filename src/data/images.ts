/**
 * Every photograph on the site is referenced from here.
 *
 * These are royalty-free Unsplash assets. Keys are named after what the
 * photograph actually shows, so a section never ends up captioned as one
 * subject while displaying another. Ids are checked by
 * `scripts/check-images.mjs` and the rendered subjects were reviewed visually.
 *
 * TODO (client): replace with Execovate brand photography when available. Only
 * this file needs to change — nothing imports Unsplash URLs directly.
 */

const UNSPLASH = "https://images.unsplash.com";

/** Builds a sensibly sized, auto-formatted Unsplash URL. */
function photo(id: string, width = 1920) {
  return `${UNSPLASH}/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  /* --- Infrastructure & technology ------------------------------------- */
  /** Cabled server cabinets in a dark data hall. */
  dataCentre: photo("photo-1558494949-ef010cbdcc31"),
  /** Wall of monitors in a darkened operations room. */
  controlRoom: photo("photo-1605810230434-7631ac76ec81"),
  /** Macro circuit board. */
  circuitry: photo("photo-1518770660439-4636190af475"),
  /** Structured network patch panel and cabling. */
  networkCables: photo("photo-1544197150-b99a580bb7a8"),
  /** Earth at night, city lights visible from orbit. */
  networkGlobe: photo("photo-1451187580459-43490279c0fa"),

  /* --- Architecture ---------------------------------------------------- */
  /** Faceted white civic building against sky. */
  architectureWhite: photo("photo-1487958449943-2429e8be8625"),
  /** Financial-district towers from street level. */
  architectureFacade: photo("photo-1486406146926-c627a92ad1ab"),
  /** Glass towers looking straight up. */
  towers: photo("photo-1462206092226-f46025ffe607"),

  /* --- Workplace ------------------------------------------------------- */
  /** Quiet office corridor with glass partitions. */
  officeInterior: photo("photo-1497366216548-37526070297c"),
  /** Meeting room seen through glass. */
  officeMeeting: photo("photo-1497366754035-f200968a6e72"),
  /** Open-plan floor at work. */
  officeDesks: photo("photo-1504384308090-c894fdcc538d"),
  /** Small team working through notes on a wall. */
  workshop: photo("photo-1552664730-d307ca884978"),
  /** Reading room bookshelves. */
  library: photo("photo-1523240795612-9a054b0db644"),
  /** Hand-drafted technical drawings on a desk. */
  engineeringDrawings: photo("photo-1581092160562-40aa08e78837"),

  /* --- Sector texture --------------------------------------------------- */
  /** Vehicle bodies on an assembly line. */
  manufacturing: photo("photo-1567789884554-0b844b597180"),
  /** Welding sparks in a fabrication shop. */
  fabrication: photo("photo-1504328345606-18bbc8c9d7d1"),
  /** Operating theatre. */
  healthcare: photo("photo-1516549655169-df83a0774514"),
  /** Researchers in a laboratory. */
  laboratory: photo("photo-1581093450021-4a7360e9a6b5"),
  /** Candlestick market chart. */
  finance: photo("photo-1611974789855-9c2a0a7236a3"),
  /** Reinforcement steel and site crew. */
  construction: photo("photo-1504307651254-35680f356dfd"),
  /** Supermarket aisle. */
  retail: photo("photo-1441986300917-64674bd600d8"),
  /** Graduation caps thrown in the air. */
  education: photo("photo-1541339907198-e08756dedf3f"),
  /** High-bay warehouse racking. */
  warehouse: photo("photo-1587293852726-70cdb56c2866"),
  /** Container terminal from the air. */
  freight: photo("photo-1494412574643-ff11b0a5c1c3"),
  /** Empty parliamentary debating chamber. */
  parliament: photo("photo-1555848962-6e79363ec58f"),
} as const;

export type ImageKey = keyof typeof images;
