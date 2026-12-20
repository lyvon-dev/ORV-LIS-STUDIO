// Coleções oficiais e fotografias demonstrativas (exemplos artísticos criados com IA).
import casamentos1 from "@/assets/photos/casamentos-1.webp";
import casamentos2 from "@/assets/photos/casamentos-2.webp";
import casamentos3 from "@/assets/photos/casamentos-3.webp";
import casais1 from "@/assets/photos/casais-1.webp";
import casais2 from "@/assets/photos/casais-2.webp";
import casais3 from "@/assets/photos/casais-3.webp";
import gestantes1 from "@/assets/photos/gestantes-1.webp";
import gestantes2 from "@/assets/photos/gestantes-2.webp";
import gestantes3 from "@/assets/photos/gestantes-3.webp";
import aniversarios1 from "@/assets/photos/aniversarios-1.webp";
import aniversarios2 from "@/assets/photos/aniversarios-2.webp";
import aniversarios3 from "@/assets/photos/aniversarios-3.webp";
import formaturas1 from "@/assets/photos/formaturas-1.webp";
import formaturas2 from "@/assets/photos/formaturas-2.webp";
import formaturas3 from "@/assets/photos/formaturas-3.webp";
import infantis1 from "@/assets/photos/infantis-1.webp";
import infantis2 from "@/assets/photos/infantis-2.webp";
import infantis3 from "@/assets/photos/infantis-3.webp";
import retratos1 from "@/assets/photos/retratos-1.webp";
import retratos2 from "@/assets/photos/retratos-2.webp";
import retratos3 from "@/assets/photos/retratos-3.webp";
import familia1 from "@/assets/photos/familia-1.webp";
import familia2 from "@/assets/photos/familia-2.webp";
import familia3 from "@/assets/photos/familia-3.webp";
import bodas1 from "@/assets/photos/bodas-1.webp";
import bodas2 from "@/assets/photos/bodas-2.webp";
import bodas3 from "@/assets/photos/bodas-3.webp";

export interface Photo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** object-position usado quando a fotografia é recortada. */
  focus: string;
  collection: string;
}

export interface Collection {
  slug: string;
  number: string;
  name: string;
  description: string;
  photos: [Photo, Photo, Photo];
}

function photo(
  collection: string,
  index: number,
  src: string,
  alt: string,
  focus: string,
  landscape: boolean,
): Photo {
  return {
    id: `${collection}-${index}`,
    src,
    alt,
    focus,
    collection,
    width: 1100,
    height: landscape ? 733 : 1375,
  };
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "casamentos",
    number: "01",
    name: "Casamentos",
    description: "Momentos de amor transformados em recordações extraordinárias.",
    photos: [
      photo("casamentos", 1, casamentos1, "Noivos em galeria de palácio com lustres de cristal", "center 30%", false),
      photo("casamentos", 2, casamentos2, "Noivos caminhando de mãos dadas sob arco de flores brancas", "center", true),
      photo("casamentos", 3, casamentos3, "Noiva com véu e buquê de peônias ao lado de uma janela", "center 25%", false),
    ],
  },
  {
    slug: "casais",
    number: "02",
    name: "Ensaios de Casais",
    description: "Retratos que celebram conexão, cumplicidade e amor.",
    photos: [
      photo("casais", 1, casais1, "Casal abraçado em campo dourado ao pôr do sol", "center 25%", false),
      photo("casais", 2, casais2, "Casal caminhando descalço na praia ao entardecer", "center", true),
      photo("casais", 3, casais3, "Casal de rostos encostados em rua antiga iluminada", "center 25%", false),
    ],
  },
  {
    slug: "gestantes",
    number: "03",
    name: "Ensaios Gestantes",
    description: "A beleza da maternidade eternizada em imagens especiais.",
    photos: [
      photo("gestantes", 1, gestantes1, "Gestante com vestido de seda champanhe junto à cortina", "center 25%", false),
      photo("gestantes", 2, gestantes2, "Gestante de perfil em campo ao pôr do sol", "center", true),
      photo("gestantes", 3, gestantes3, "Gestante com vestido verde em retrato de estúdio", "center 20%", false),
    ],
  },
  {
    slug: "aniversarios",
    number: "04",
    name: "Aniversários",
    description: "Uma nova idade, novas histórias e imagens inesquecíveis.",
    photos: [
      photo("aniversarios", 1, aniversarios1, "Mulher ao lado de bolo branco com detalhes dourados e balões", "center 25%", false),
      photo("aniversarios", 2, aniversarios2, "Homem sorrindo diante do bolo com velas acesas", "center", true),
      photo("aniversarios", 3, aniversarios3, "Senhora segurando um pequeno bolo com uma vela", "center 25%", false),
    ],
  },
  {
    slug: "formaturas",
    number: "05",
    name: "Formaturas",
    description: "Uma conquista merece ser celebrada e eternizada.",
    photos: [
      photo("formaturas", 1, formaturas1, "Formanda de beca e capelo segurando o diploma", "center 25%", false),
      photo("formaturas", 2, formaturas2, "Formando de beca em biblioteca clássica", "center", true),
      photo("formaturas", 3, formaturas3, "Formanda de beca na escadaria da universidade", "center 30%", false),
    ],
  },
  {
    slug: "infantis",
    number: "06",
    name: "Ensaios Infantis",
    description: "A magia da infância transformada em lembranças especiais.",
    photos: [
      photo("infantis", 1, infantis1, "Menina sorrindo em cenário delicado com flores secas", "center 30%", false),
      photo("infantis", 2, infantis2, "Menino soprando um dente-de-leão no campo", "center", true),
      photo("infantis", 3, infantis3, "Criança brincando com brinquedos de madeira", "center 30%", false),
    ],
  },
  {
    slug: "retratos",
    number: "07",
    name: "Retratos Individuais",
    description: "Personalidade, identidade e estilo em cada detalhe.",
    photos: [
      photo("retratos", 1, retratos1, "Retrato editorial feminino com blazer preto", "center 20%", false),
      photo("retratos", 2, retratos2, "Retrato editorial masculino com luz lateral", "70% center", true),
      photo("retratos", 3, retratos3, "Retrato feminino em fundo claro com camisa branca", "center 20%", false),
    ],
  },
  {
    slug: "familia",
    number: "08",
    name: "Ensaios de Família",
    description: "Histórias de carinho e união que merecem permanecer.",
    photos: [
      photo("familia", 1, familia1, "Família caminhando de mãos dadas no parque", "center 30%", false),
      photo("familia", 2, familia2, "Pais com o bebê na praia pela manhã", "center", true),
      photo("familia", 3, familia3, "Avó, mãe e filha abraçadas na varanda", "center 25%", false),
    ],
  },
  {
    slug: "bodas",
    number: "09",
    name: "Bodas e Renovação de Votos",
    description: "Celebrando histórias de amor que atravessam o tempo.",
    photos: [
      photo("bodas", 1, bodas1, "Casal maduro de mãos dadas em jardim de rosas", "center 30%", false),
      photo("bodas", 2, bodas2, "Casal maduro dançando sob luzes ao entardecer", "center", true),
      photo("bodas", 3, bodas3, "Casal de mãos unidas em capela à luz de velas", "center 25%", false),
    ],
  },
];

export const ALL_PHOTOS: Photo[] = COLLECTIONS.flatMap((c) => c.photos);

export function findCollection(slug: string | undefined): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export const STYLES = [
  "Romântico",
  "Cinematográfico",
  "Luxuoso",
  "Natural",
  "Editorial",
  "Clássico",
  "Personalizado",
] as const;
