import type { ContactBlock } from "@/lib/contact-content";

/**
 * Projects·Desire·Studio·Contact 하단의 저작권 표시. 상호는 Contact 관리자에서 고친다.
 * `fixed` 이면 화면 아래에 고정하고, 본문 끝이 가려지지 않게 같은 높이의 빈 칸을 둔다.
 */
export function InfoFooter({
  block,
  fixed = false,
}: {
  block: ContactBlock;
  fixed?: boolean;
}) {
  const name = `${block.title} ${block.titleSuffix}`.trim();
  const text = (
    <p className="text-xs font-light leading-[18px]">
      © {new Date().getFullYear()} by {name}. All rights reserved.
    </p>
  );
  const look = "px-6 text-center font-[Helvetica,Arial,sans-serif] text-[#a0a09f]";

  if (!fixed) {
    return <footer className={`${look} pb-16 pt-9`}>{text}</footer>;
  }
  return (
    <>
      <div aria-hidden className="h-11" />
      <footer
        className={`${look} fixed inset-x-0 bottom-0 z-40 flex h-11 items-center justify-center bg-[#F5F4F0]`}
      >
        {text}
      </footer>
    </>
  );
}
