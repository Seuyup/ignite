/** Contact 페이지 상단 정보·지도 내용. DB `menu` 의 contact 문서 `contents` 에 저장한다. */

export type ContactBlock = {
  title: string;
  titleSuffix: string;
  company: string;
  address: string;
  addressEn: string;
  tel: string;
  fax: string;
  email: string;
};

export type ContactContent = {
  blocks: [ContactBlock, ContactBlock];
  map: { lat: number | null; lng: number | null; zoom: number };
  showForm: boolean;
  formIntro: string;
};

export const CONTACT_BLOCK_FIELDS: { key: keyof ContactBlock; label: string }[] = [
  { key: "title", label: "상호 (굵게)" },
  { key: "titleSuffix", label: "상호 뒤 (가늘게)" },
  { key: "company", label: "정식 명칭" },
  { key: "address", label: "주소" },
  { key: "addressEn", label: "영문 주소" },
  { key: "tel", label: "Tel" },
  { key: "fax", label: "Fax" },
  { key: "email", label: "Email" },
];

const EMPTY_BLOCK: ContactBlock = {
  title: "",
  titleSuffix: "",
  company: "",
  address: "",
  addressEn: "",
  tel: "",
  fax: "",
  email: "",
};

export const DEFAULT_CONTACT_CONTENT: ContactContent = {
  blocks: [
    {
      title: "ignite",
      titleSuffix: "Architects",
      company: "이그나이트 건축사사무소",
      address: "서울특별시 강남구 도곡로2길 14, 2층",
      addressEn: "2F, 14, Dogok-ro 2-gil, Gangnam-gu, Seoul",
      tel: "010-6865-4597",
      fax: "02-2138-2636",
      email: "ignite2403@gmail.com",
    },
    EMPTY_BLOCK,
  ],
  map: { lat: 37.488734, lng: 127.033127, zoom: 15 },
  showForm: true,
  formIntro:
    "프로젝트를 논의하고 싶으시다면, 전화를 주시거나 아래 양식을 작성해 주세요. 가능한 빨리 상담 일정을 잡아드리겠습니다. 채용을 원하시는 경우, PDF 형식의 포트폴리오와 이력서를 아래 이메일로 보내주세요.",
};

function toBlock(raw: unknown): ContactBlock {
  const obj = (raw ?? {}) as Record<string, unknown>;
  const block = { ...EMPTY_BLOCK };
  for (const { key } of CONTACT_BLOCK_FIELDS) {
    const v = obj[key];
    if (typeof v === "string") block[key] = v;
  }
  return block;
}

/** 저장된 값이 없으면 기본값을 쓴다. */
export function parseContactContent(raw: unknown): ContactContent {
  const obj = raw as Partial<ContactContent> | null | undefined;
  if (!obj || !Array.isArray(obj.blocks)) return DEFAULT_CONTACT_CONTENT;
  return {
    blocks: [toBlock(obj.blocks[0]), toBlock(obj.blocks[1])],
    map: {
      lat: typeof obj.map?.lat === "number" ? obj.map.lat : null,
      lng: typeof obj.map?.lng === "number" ? obj.map.lng : null,
      zoom: typeof obj.map?.zoom === "number" ? obj.map.zoom : 15,
    },
    showForm: obj.showForm !== false,
    formIntro: typeof obj.formIntro === "string" ? obj.formIntro : "",
  };
}

export function hasBlockContent(block: ContactBlock): boolean {
  return CONTACT_BLOCK_FIELDS.some(({ key }) => block[key].trim() !== "");
}
