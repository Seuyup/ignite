import { R2Image } from "@/components/R2Image";
import {
  EMPTY_STAFF,
  type AboutContent,
  type AboutStaff,
} from "@/lib/about-content";

/** 내용을 입력하기 전에 개발 화면에서만 배치를 보여주는 예시 */
const PREVIEW = process.env.NODE_ENV !== "production";
const PREVIEW_NAME = "대표 건축사 이름 (예시)";
const PREVIEW_PROFILE = `약력을 입력하세요 (예시)
Founder / CEO

| CERTIFICATE
대한민국 건축사

| AWARDS
수상 내역

| SELECTED WORKS
대표 작업`;
const PREVIEW_STAFF: AboutStaff[] = [1, 2, 3].map((n) => ({
  ...EMPTY_STAFF,
  name: `이름 ${n} (예시)`,
  role: "직책",
  qualification: "자격",
  email: "email@example.com",
}));

function StaffCard({ staff }: { staff: AboutStaff }) {
  return (
    <li className="relative aspect-[300/513] w-full overflow-hidden bg-neutral-300">
      {staff.photo && (
        <R2Image
          src={staff.photo}
          alt={staff.name}
          mode="fill"
          className="object-cover grayscale"
          sizes="(max-width: 768px) 100vw, 300px"
        />
      )}
      <div className="absolute inset-x-2.5 top-3 min-h-[187px] bg-white px-[18px] pb-4 pt-[38px] text-sm text-[#2f2e2e]">
        <p className="text-lg leading-6">{staff.name}</p>
        {staff.role && <p className="mt-3">| {staff.role}</p>}
        {staff.qualification && <p className="mt-2">{staff.qualification}</p>}
        {staff.email && (
          <p className="mt-2 break-all">
            <a href={`mailto:${staff.email}`}>{staff.email}</a>
          </p>
        )}
      </div>
    </li>
  );
}

/** 대표 건축사 약력과 직원 카드. Studio 페이지에 보여준다. */
export function AboutPeople({ about }: { about: AboutContent }) {
  const leadName = about.leadName || (PREVIEW ? PREVIEW_NAME : "");
  const leadProfile = about.leadProfile || (PREVIEW ? PREVIEW_PROFILE : "");
  const staff = about.staff.length
    ? about.staff
    : PREVIEW
      ? PREVIEW_STAFF
      : [];

  return (
    <>
      {(leadName || leadProfile) && (
        <section className="mx-auto w-full max-w-[980px] px-5 pb-16 pt-10 md:px-[38px] md:pt-[65px]">
          <h2 className="is-regular text-base leading-[22px]">{about.leadLabel}</h2>
          <p className="is-bold mt-1.5 text-[22px] leading-[30.8px]">{leadName}</p>
          <div className="text-sm leading-[19.6px]">
            {leadProfile.split(/\r?\n/).map((line, i) => (
              <p key={i} className={line.startsWith("|") ? "is-bold" : undefined}>
                {line || " "}
              </p>
            ))}
          </div>
        </section>
      )}

      {staff.length > 0 && (
        <section className="mx-auto w-full max-w-[980px] px-5 pb-[76px] pt-[50px] md:px-[22px]">
          <h2 className="text-lg md:px-4">{about.staffHeading}</h2>
          <ul className="mt-[88px] grid gap-[18px] sm:grid-cols-2 md:grid-cols-3">
            {staff.map((s, i) => (
              <StaffCard key={i} staff={s} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
