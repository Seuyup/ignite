import type { ContactBlock } from "@/lib/contact-content";

/** Projects·Desire·Studio·Contact 하단의 저작권 표시. 상호는 Contact 관리자에서 고친다. */
export function InfoFooter({ block }: { block: ContactBlock }) {
  const name = `${block.title} ${block.titleSuffix}`.trim();
  return (
    <footer className="px-6 pb-16 pt-9 text-center font-[Helvetica,Arial,sans-serif] text-[#a0a09f]">
      <p className="text-xs font-light leading-[18px]">
        © {new Date().getFullYear()} by {name}. All rights reserved.
      </p>
    </footer>
  );
}
