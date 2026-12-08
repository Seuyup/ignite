import type { ContactBlock } from "@/lib/contact-content";

function FooterItem({ label, lines }: { label: string; lines: string[] }) {
  const filled = lines.filter(Boolean);
  if (filled.length === 0) return null;
  return (
    <div>
      <p className="mb-1.5 text-[10px] font-bold leading-3">{label}</p>
      {filled.map((line) => (
        <p key={line} className="text-[11px] font-light leading-[14px]">
          {line}
        </p>
      ))}
    </div>
  );
}

/** Projects·Desire·Studio·Contact 하단의 가운데 정렬 푸터. 내용은 Contact 관리자에서 고친다. */
export function InfoFooter({ block }: { block: ContactBlock }) {
  const name = `${block.title} ${block.titleSuffix}`.trim();
  return (
    <footer className="px-6 pb-16 pt-9 text-center font-[Helvetica,Arial,sans-serif] text-[#a0a09f]">
      {/* PC 는 가로 한 줄, 좁은 화면은 세로로 */}
      <div className="mb-8 flex flex-col items-center gap-5 md:flex-row md:items-start md:justify-center md:gap-24">
        <FooterItem label="ADDRESS" lines={[block.address, block.addressEn]} />
        <FooterItem label="EMAIL" lines={[block.email]} />
        <FooterItem label="PHONE" lines={[block.tel]} />
      </div>
      <p className="text-xs font-light leading-[18px]">
        © {new Date().getFullYear()} by {name}. All rights reserved.
      </p>
    </footer>
  );
}
