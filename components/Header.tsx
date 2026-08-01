import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-20 flex h-[76px] items-center justify-center border-b border-black/[.055] bg-[#fbfaf7]/85 px-5 backdrop-blur-xl sm:h-[88px]">
      <Link
        href="/"
        aria-label="Web Om Prakash home"
        className="relative h-12 w-[220px] overflow-hidden"
      >
        <Image
          src="/web-om-prakash-logo-v2.png"
          alt="Web Om Prakash"
          width={612}
          height={408}
          priority
          className="absolute -left-[3px] -top-[44px] h-auto w-[245px] max-w-none"
        />
      </Link>
    </header>
  );
}
