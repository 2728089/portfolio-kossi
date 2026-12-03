"use client";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { navigation } from "../../data/navigation";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigation principale" className="relative bg-slate-950 rounded-lg text-white gap-6 px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">
        Kossi Amen ADZOYI
      </Link> 
      <div className="hidden lg:flex gap-6 ">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "text-blue-400" : "text-white"}
            aria-current={pathname === item.href ? "page" : undefined}
            >
            {item.label}
          </Link>
        ))}
      </div>

      <Link href="/cv/cv.pdf" download
        className=" hidden lg:inline-flex bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
        Télécharger CV
      </Link>

      <div className="lg:hidden">
        <MobileMenu />
      </div>
    </nav>
  );
} 