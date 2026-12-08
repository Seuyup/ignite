/** About 페이지 내용. DB `menu` 의 about 문서 `contents` 에 저장한다. */

export type AboutStaff = {
  name: string;
  role: string;
  qualification: string;
  email: string;
  photo: string;
};

export type AboutContent = {
  headingKo: string;
  bodyKo: string;
  headingEn: string;
  bodyEn: string;
  leadLabel: string;
  leadName: string;
  /** 줄 단위 약력. `|` 로 시작하는 줄은 소제목으로 굵게 표시한다. */
  leadProfile: string;
  staffHeading: string;
  staff: AboutStaff[];
};

export const EMPTY_STAFF: AboutStaff = {
  name: "",
  role: "",
  qualification: "",
  email: "",
  photo: "",
};

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  headingKo: "작은 아이디어로부터",
  bodyKo: "이그나이트 건축사사무소는 작은 아이디어로부터 시작합니다.",
  headingEn: "We think differently.",
  bodyEn: "We may see the same thing, but we think differently.",
  leadLabel: "Lead Architect",
  leadName: "",
  leadProfile: "",
  staffHeading: "Architects / Staff",
  staff: [],
};

const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback);

/** 저장된 값이 없으면 기본값을 쓴다. */
export function parseAboutContent(raw: unknown): AboutContent {
  if (!raw || typeof raw !== "object") return DEFAULT_ABOUT_CONTENT;
  const o = raw as Record<string, unknown>;
  return {
    headingKo: str(o.headingKo),
    bodyKo: str(o.bodyKo),
    headingEn: str(o.headingEn),
    bodyEn: str(o.bodyEn),
    leadLabel: str(o.leadLabel),
    leadName: str(o.leadName),
    leadProfile: str(o.leadProfile),
    staffHeading: str(o.staffHeading),
    staff: (Array.isArray(o.staff) ? o.staff : []).map((item) => {
      const s = (item ?? {}) as Record<string, unknown>;
      return {
        name: str(s.name),
        role: str(s.role),
        qualification: str(s.qualification),
        email: str(s.email),
        photo: str(s.photo),
      };
    }),
  };
}
