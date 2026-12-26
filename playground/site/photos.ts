/** Fotos de playground/public/media, com descrição e crédito. Trocou a foto? Troque a linha aqui. */
const by = (user: string) => `https://unsplash.com/pt-br/@${user}?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText`;
const at = (slug: string) => `https://unsplash.com/pt-br/fotografias/${slug}?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText`;

export const PHOTOS = {
  mesa: {
    src: "/media/mesa.webp",
    alt: "Robô de peças de montar sobre um tapete de competição, entre modelos de missão",
    caption: "Na mesa",
    author: "Hung Nguyen Phi",
    profile: by("hungnp92"),
    photo: at("carro-de-brinquedo-de-controle-remoto-na-pista-do-carro-verde-5Bo6OfopSi0"),
  },
  robo: {
    src: "/media/robo.webp",
    alt: "Robôs brancos com sensores de distância, lado a lado numa prateleira",
    caption: "Sensor novo",
    author: "Jelleke Vanooteghem",
    profile: by("ilumire"),
    photo: at("dois-dispositivos-eletronicos-brancos-e-pretos-com-rodas-6NUlOHM40w8"),
  },
  podio: {
    src: "/media/podio.webp",
    alt: "Pódio branco com os números 1, 2 e 3 ao lado de uma pista azul",
    caption: "O pódio",
    author: "Peter Burdon",
    profile: by("peterburdon"),
    photo: at("pessoa-em-shorts-azuis-em-pe-no-campo-azul-e-branco-durante-o-dia-2XpYOvE_OeQ"),
  },
  equipe: {
    src: "/media/equipe.webp",
    alt: "Grupo reunido em volta de uma bancada com miniaturas de carros",
    caption: "Dia de bancada",
    author: "I'M ZION",
    profile: by("ziontech"),
    photo: at("grupo-de-pessoas-trabalhando-juntas-em-um-projeto-KMwUn0SidA8"),
  },
  carros: {
    src: "/media/carros.webp",
    alt: "Carros robóticos azuis de rodas grandes, em fila",
    caption: "Prontos para sair",
    author: "Mikhail Seleznev",
    profile: by("mihmihfoto"),
    photo: at("varios-veiculos-roboticos-azuis-com-rodas-alinhados-_2r05WCBe4A"),
  },
} as const;
