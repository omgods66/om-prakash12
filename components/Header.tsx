import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-20 flex h-[76px] items-center justify-center border-b border-black/[.055] bg-[#fbfaf7]/85 px-5 backdrop-blur-xl sm:h-[88px]">
      <Link href="/" aria-label="Web Om Prakash home" className="text-[17px] font-extrabold tracking-[-.045em] text-[#111827] sm:text-[19px]">
        Web <span className="text-[#5b5ce2]">Om</span> Prakash
      </Link>
    </header>
  );
}
