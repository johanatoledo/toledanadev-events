
const imagePath = "/themes/eternal-love/images";

const events = [
  {
    id: "demo-eternal-love",
    slug: "eternal-love",
    type: "wedding",
    theme: "eternal-love",
    status: "published",
    isDemo: true,
    locale: "es-PE",
    timezone: "America/Lima",

    couple: {
      firstName: "Valentina",
      secondName: "Sebastián",
      initials: "V & S",
    },

    date: {
      startsAt: "2027-09-18T17:00:00-05:00",
      displayDate: "18 de septiembre de 2027",
      displayTime: "5:00 p. m.",
    },

    appearance: {
      primaryColor: "#263C32",
      secondaryColor: "#B99B62",
      backgroundColor: "#F7F2E8",
      botanicalColor: "#A5B39A",
      textColor: "#302D29",
    },

    content: {
      invitationLabel: "Tenemos algo especial que compartir contigo",
      openingMessage: "Hay momentos que merecen ser eternos.",
      openingButton: "Abrir invitación",
      heroLabel: "Nuestra boda",
      heroMessage: "El amor nos encontró y hoy queremos compartir contigo el comienzo de nuestra historia para siempre.",
      countdownTitle: "Cada segundo nos acerca a nuestro gran día",
      closingMessage: "Tu presencia hará que este día sea todavía más especial.",
      farewell: "Con todo nuestro amor",
    },

    media: {
      coverImage: null,
      heroImage: `${imagePath}/noviosconflores.png`,
      heroAlt: "Retrato de los novios Valentina y Sebastián",
      heroPosition: "center 40%",
      music: "/audio/eterna-love.mp3",

      decorations: {
        leftBranch: `${imagePath}/leftBranch.png`,
        rightBranch: `${imagePath}/rightBranch.png`,
        paperTexture: `${imagePath}/papertexture.png`,
        goldOrnament: `${imagePath}/gold-ornament.png`,
      },

      gallery: [
        {
          id: "gallery-01",
          src: `${imagePath}/conociendonos.png`,
          alt: "Un momento especial de nuestra historia",
        },
        {
          id: "gallery-02",
          src: `${imagePath}/aventura-juntos.png`,
          alt: "Compartiendo momentos inolvidables",
        },
        {
          id: "gallery-03",
          src: `${imagePath}/el-si-que-cambio.png`,
          alt: "Celebrando nuestro amor",
        },
      ],
    },

    story: {
      title: "Nuestra historia",
      subtitle: "Todo comenzó con una mirada",

      introduction:
        "Entre casualidades, sonrisas y momentos inesperados, descubrimos que la vida tenía preparado algo maravilloso para nosotros.",

      moments: [
        {
          id: "first-meeting",
          year: "2022",
          title: "El día que nos conocimos",
          description: "Sin imaginarlo, aquel encuentro se convertiría en el inicio de nuestra historia.",
          image: `${imagePath}/conociendonos.png`,
        },
        {
          id: "adventures",
          year: "2024",
          title: "Nuestra aventura juntos",
          description: "Aprendimos que los momentos más hermosos son aquellos que compartimos.",
          image: `${imagePath}/aventura-juntos.png`,
        },
        {
          id: "proposal",
          year: "2026",
          title: "Un sí para toda la vida",
          description: "Decidimos caminar juntos y construir nuestro propio para siempre.",
          image: `${imagePath}/el-si-que-cambio.png`,
        },
      ],
    },

    locations: [
      {
        id: "ceremony",
        type: "ceremony",
        title: "Ceremonia",
        venue: "Lugar de ceremonia por definir",
        address: "Lima, Perú",
        time: "5:00 p. m.",
        mapUrl: null,
      },
      {
        id: "reception",
        type: "reception",
        title: "Recepción",
        venue: "Lugar de recepción por definir",
        address: "Lima, Perú",
        time: "6:30 p. m.",
        mapUrl: null,
      },
    ],

    schedule: [
      {
        id: "ceremony",
        icon: "church",
        time: "5:00 p. m.",
        title: "Ceremonia",
        description: "El comienzo de nuestro para siempre.",
      },
      {
        id: "reception",
        icon: "wine",
        time: "6:30 p. m.",
        title: "Recepción",
        description: "Brindemos por el amor.",
      },
      {
        id: "dinner",
        icon: "utensils",
        time: "8:00 p. m.",
        title: "Cena",
        description: "Compartamos una noche inolvidable.",
      },
      {
        id: "first-dance",
        icon: "heart",
        time: "9:00 p. m.",
        title: "Nuestro primer baile",
        description: "Una canción, dos corazones.",
      },
      {
        id: "party",
        icon: "music",
        time: "9:30 p. m.",
        title: "¡A celebrar!",
        description: "Que comience la fiesta.",
      },
    ],

    dressCode: {
      title: "Elegante formal",
      description: "Nos encantará compartir este día contigo. Te invitamos a elegir un atuendo elegante y acorde a nuestra celebración.",
      colors: [
        {
          name: "Verde oliva",
          hex: "#263C32",
        },
        {
          name: "Verde salvia",
          hex: "#A5B39A",
        },
        {
          name: "Champán",
          hex: "#B99B62",
        },
        {
          name: "Arena",
          hex: "#D8C8B2",
        },
      ],
      note: "Agradecemos reservar el color blanco para la novia.",
    },

    gifts: {
      title: "Tu presencia es nuestro mejor regalo",
      description: "Si deseas tener un detalle adicional con nosotros, agradecemos profundamente tu cariño.",
      links: [],
      accounts: [],
    },

    features: {
      interactiveCover: true,
      musicPlayer: true,
      countdown: true,
      story: true,
      gallery: true,
      locations: true,
      timeline: true,
      dressCode: true,
      giftRegistry: true,
      rsvp: false,
      digitalPass: false,
      guestbook: false,
      sharedAlbum: false,
    },
  },
];

export function getEventBySlug(slug) {
  return events.find(
    (event) => event.slug === slug && event.status === "published"
  ) ?? null;
}

export default events;
